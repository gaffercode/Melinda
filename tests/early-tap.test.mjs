import assert from "node:assert/strict";
import test from "node:test";
import { runInNewContext } from "node:vm";

const { EARLY_TAP_ATTRIBUTE, EARLY_TAP_SCRIPT, replayEarlyTap } = await import("../src/lib/early-tap.ts");

class FakeElement {
  constructor(attributes = []) {
    this.attributes = new Set(attributes);
    this.parent = null;
    this.isConnected = true;
    this.clicks = 0;
  }
  closest(selector) {
    assert.equal(selector, `[${EARLY_TAP_ATTRIBUTE}]`);
    for (let node = this; node; node = node.parent) if (node.attributes.has(EARLY_TAP_ATTRIBUTE)) return node;
    return null;
  }
  click() {
    this.clicks += 1;
  }
}

function boot() {
  const listeners = new Set();
  const document = {
    addEventListener(type, listener, capture) {
      assert.equal(type, "click");
      assert.equal(capture, true, "the keeper listens in the capture phase");
      listeners.add(listener);
    },
    removeEventListener(type, listener) {
      listeners.delete(listener);
    },
  };
  const window = {};
  runInNewContext(EARLY_TAP_SCRIPT, { document, window, Element: FakeElement });
  const click = (target) => {
    for (const listener of [...listeners]) listener({ target });
  };
  return { document, window, listeners, click };
}

test("before React listens, the last tap inside an opt-in element is kept", () => {
  const { window, click } = boot();
  const button = new FakeElement([EARLY_TAP_ATTRIBUTE]);
  const label = new FakeElement();
  label.parent = button;
  click(new FakeElement());
  assert.equal(window.__melindaEarlyTap, undefined, "a tap outside [data-early-tap] is ignored");
  click(label);
  assert.equal(window.__melindaEarlyTap, button, "a tap on a child resolves to the opt-in button");
});

test("once React listens, the keeper records nothing and removes its listener", () => {
  const { document, window, listeners, click } = boot();
  document.__reactContainer$abc = {};
  click(new FakeElement([EARLY_TAP_ATTRIBUTE]));
  assert.equal(window.__melindaEarlyTap, undefined);
  assert.equal(listeners.size, 0);
});

test("replayEarlyTap clicks a kept, connected target once and clears it", () => {
  const previous = globalThis.HTMLElement;
  globalThis.HTMLElement = FakeElement;
  try {
    const button = new FakeElement([EARLY_TAP_ATTRIBUTE]);
    const win = { __melindaEarlyTap: button };
    replayEarlyTap(win);
    replayEarlyTap(win);
    assert.equal(button.clicks, 1);
    assert.equal(win.__melindaEarlyTap, undefined);

    const gone = new FakeElement([EARLY_TAP_ATTRIBUTE]);
    gone.isConnected = false;
    replayEarlyTap({ __melindaEarlyTap: gone });
    assert.equal(gone.clicks, 0, "a target removed from the page is not clicked");

    replayEarlyTap({});
  } finally {
    globalThis.HTMLElement = previous;
  }
});
