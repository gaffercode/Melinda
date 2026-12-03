#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "::1", "[::1]"]);
const MAX_TIMEOUT_MS = 2_147_483_647;
const SAFE_FIELD_CHARS = /^[a-zA-Z0-9._[\]-]+$/;
const SAFE_CONTRACT_FIELD =
  /^(?:feed|schemaVersion|generatedAt|items(?:\[\d+\](?:\.(?:slug|category|title|summary|publishedAt|highlights(?:\[\d+\])?|paragraphs(?:\[\d+\])?|image(?:\.(?:url|alt))?))?)?)$/;
const RUNBOOK_PATH = "docs/news-feed-runbook.md";
const NEWS_FEED_MODULE_URL = new URL("../src/lib/news-feed.ts", import.meta.url);
const NEWS_FEED_MODULE_HREF = NEWS_FEED_MODULE_URL.href;
const NEWS_FEED_MODULE_PATH = fileURLToPath(NEWS_FEED_MODULE_URL);

let readNewsFeedPromise;

async function loadReadNewsFeed() {
  if (!readNewsFeedPromise) {
    readNewsFeedPromise = (async () => {
      const hook = registerHooks({
        load(url, context, nextLoad) {
          if (url === NEWS_FEED_MODULE_HREF) {
            return {
              format: "module-typescript",
              source: readFileSync(NEWS_FEED_MODULE_PATH, "utf8"),
              shortCircuit: true,
            };
          }
          return nextLoad(url, context);
        },
      });
      try {
        const mod = await import(NEWS_FEED_MODULE_HREF);
        return mod.readNewsFeed;
      } finally {
        hook.deregister();
      }
    })().catch((error) => {
      readNewsFeedPromise = undefined;
      throw error;
    });
  }
  return readNewsFeedPromise;
}

class RedirectNotAllowedError extends Error {
  constructor() {
    super("redirect_not_allowed");
    this.name = "RedirectNotAllowedError";
  }
}

class TransportError extends Error {
  constructor() {
    super("network_error");
    this.name = "TransportError";
  }
}

function classifyFailure(error) {
  const cause = error instanceof Error && error.cause !== undefined ? error.cause : error;

  if (cause instanceof RedirectNotAllowedError || cause?.name === "RedirectNotAllowedError") {
    return "redirect_not_allowed";
  }

  if (cause instanceof TransportError || cause?.name === "TransportError") {
    return "network_error";
  }

  if (cause instanceof SyntaxError || cause?.name === "SyntaxError") {
    return "invalid_json";
  }

  if (cause instanceof Error) {
    if (cause.name === "AbortError" || cause.name === "TimeoutError") {
      return "timeout";
    }
    if (/^timeout after \d+ ms$/.test(cause.message)) {
      return "timeout";
    }
    const statusMatch = /^status (\d{3})$/.exec(cause.message);
    if (statusMatch) {
      return `http_status_${statusMatch[1]}`;
    }
    if (cause.message.startsWith("news_feed_invalid: ")) {
      const field = cause.message.slice("news_feed_invalid: ".length);
      if (field.length <= 64 && SAFE_FIELD_CHARS.test(field) && SAFE_CONTRACT_FIELD.test(field)) {
        return `invalid_contract:${field}`;
      }
      return "invalid_contract:unknown";
    }
  }

  return "network_error";
}

export async function runNewsFeedPreflight({
  url,
  requireUrl = false,
  allowInsecureLocal = false,
  timeoutMs = 4000,
  warnLatencyMs = 2500,
  fetchImpl = fetch,
  nowMs = () => performance.now(),
} = {}) {
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > MAX_TIMEOUT_MS) {
    return {
      ok: false,
      status: "fail",
      category: "invalid_args",
      itemsCount: 0,
      elapsedMs: 0,
      warnings: [],
    };
  }

  const trimmed = typeof url === "string" ? url.trim() : "";
  if (!trimmed) {
    if (requireUrl) {
      return {
        ok: false,
        status: "fail",
        category: "missing_required_url",
        itemsCount: 0,
        elapsedMs: 0,
        warnings: [],
      };
    }
    return {
      ok: true,
      status: "skip",
      category: "unset",
      itemsCount: 0,
      elapsedMs: 0,
      warnings: [],
    };
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return {
      ok: false,
      status: "fail",
      category: "invalid_url",
      itemsCount: 0,
      elapsedMs: 0,
      warnings: [],
    };
  }

  if (parsed.username || parsed.password) {
    return {
      ok: false,
      status: "fail",
      category: "userinfo_not_allowed",
      itemsCount: 0,
      elapsedMs: 0,
      warnings: [],
    };
  }

  const isHttps = parsed.protocol === "https:";
  const isAllowedLocalHttp =
    allowInsecureLocal && parsed.protocol === "http:" && LOCAL_HOSTS.has(parsed.hostname);

  if (!isHttps && !isAllowedLocalHttp) {
    return {
      ok: false,
      status: "fail",
      category: "insecure_protocol",
      itemsCount: 0,
      elapsedMs: 0,
      warnings: [],
    };
  }

  const readNewsFeed = await loadReadNewsFeed();
  const startedAt = nowMs();
  try {
    const items = await readNewsFeed(async (signal) => {
      let response;
      try {
        response = await fetchImpl(parsed.toString(), {
          headers: { Accept: "application/json" },
          cache: "no-store",
          redirect: "manual",
          signal,
        });
      } catch (err) {
        if (err?.name === "AbortError" || err?.name === "TimeoutError") {
          throw err;
        }
        throw new TransportError();
      }
      if (response.type === "opaqueredirect" || (response.status >= 300 && response.status < 400)) {
        throw new RedirectNotAllowedError();
      }
      return {
        status: response.status,
        async json() {
          try {
            return await response.json();
          } catch (err) {
            if (
              err instanceof SyntaxError ||
              err?.name === "SyntaxError" ||
              err?.name === "AbortError" ||
              err?.name === "TimeoutError"
            ) {
              throw err;
            }
            throw new TransportError();
          }
        },
      };
    }, timeoutMs);

    const elapsedMs = Math.max(0, Math.round(nowMs() - startedAt));
    const warnings = [];
    if (elapsedMs > warnLatencyMs) {
      warnings.push("latency_near_timeout");
    }
    if (items.length === 0) {
      warnings.push("empty_feed_items_verify_canary");
    }

    return {
      ok: true,
      status: "pass",
      category: "ok",
      itemsCount: items.length,
      elapsedMs,
      warnings,
    };
  } catch (error) {
    const elapsedMs = Math.max(0, Math.round(nowMs() - startedAt));
    return {
      ok: false,
      status: "fail",
      category: classifyFailure(error),
      itemsCount: 0,
      elapsedMs,
      warnings: [],
    };
  }
}

function parseCliArgs(argv) {
  const options = {
    requireUrl: false,
    allowInsecureLocal: false,
    timeoutMs: 4000,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--require-url") {
      options.requireUrl = true;
    } else if (arg === "--allow-insecure-local") {
      options.allowInsecureLocal = true;
    } else if (arg === "--timeout-ms") {
      const rawValue = argv[i + 1];
      if (!rawValue || !/^\d+$/.test(rawValue)) {
        return null;
      }
      const parsedTimeout = Number.parseInt(rawValue, 10);
      if (!Number.isSafeInteger(parsedTimeout) || parsedTimeout <= 0 || parsedTimeout > MAX_TIMEOUT_MS) {
        return null;
      }
      options.timeoutMs = parsedTimeout;
      i += 1;
    } else {
      return null;
    }
  }

  return options;
}

async function main() {
  const options = parseCliArgs(process.argv.slice(2));
  if (!options) {
    console.error(`preflight:news status=fail category=invalid_args runbook=${RUNBOOK_PATH}`);
    process.exit(2);
  }

  const result = await runNewsFeedPreflight({
    url: process.env.MELINDAOS_NEWS_FEED_URL,
    requireUrl: options.requireUrl,
    allowInsecureLocal: options.allowInsecureLocal,
    timeoutMs: options.timeoutMs,
  });

  const warningsSuffix =
    result.warnings.length > 0 ? ` warnings=${result.warnings.join(",")}` : "";
  const summary = `preflight:news status=${result.status} category=${result.category} items=${result.itemsCount} elapsedMs=${result.elapsedMs}${warningsSuffix}`;

  if (result.ok) {
    console.log(summary);
    process.exit(0);
  }

  console.error(`${summary} runbook=${RUNBOOK_PATH}`);
  process.exit(1);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await main();
}
