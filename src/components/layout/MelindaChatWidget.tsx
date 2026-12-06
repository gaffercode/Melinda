"use client";

import Link from "next/link";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, HOSPITAL_INFO } from "@/data/hospitals";
import { handlePiiSafeWhatsAppClick } from "@/lib/analytics";
import { MELINDA_3D_ASSETS } from "@/lib/melinda-3d-shader";
import { buildEmergencyReply, detectEmergencyRedFlag } from "@/lib/melinda-chat-guard";
import {
  buildLocalTopicFallback,
  type ChatLink,
  TOPICS,
  type TopicKey,
} from "@/lib/melinda-chat-topics";
import styles from "./MelindaChatWidget.module.css";
import { MelindaOrb } from "./MelindaOrb";

const QUICK_TOPICS: ReadonlyArray<{ key: TopicKey; label: string; href: string }> = [
  { key: "jadwal", label: "Jadwal dokter", href: "/jadwal-dokter" },
  { key: "daftar", label: "Pendaftaran", href: "/daftar-online" },
  { key: "bpjs", label: "BPJS & Asuransi", href: "/bpjs" },
  { key: "layanan", label: "Layanan", href: "/pusat-unggulan" },
  { key: "mcu", label: "Medical check-up", href: "/mcu" },
  { key: "lokasi", label: "Lokasi RS", href: "/rumah-sakit" },
  { key: "kontak", label: "Hubungi Melinda", href: "/hubungi-kami" },
  { key: "faq", label: "FAQ", href: "/faqs" },
];

function TopicIcon({ topic }: { topic: TopicKey }) {
  switch (topic) {
    case "jadwal":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <rect x="2.25" y="3.25" width="11.5" height="10.5" rx="2" stroke="currentColor" strokeWidth="1.25" />
          <path d="M5.25 1.75V4M10.75 1.75V4M2.5 6.5H13.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case "daftar":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <rect x="3" y="2.25" width="10" height="11.5" rx="1.75" stroke="currentColor" strokeWidth="1.25" />
          <path d="M5.5 6H10.5M5.5 8.75H10.5M5.5 11.25H8.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case "bpjs":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <path
            d="M8 2L13 4V7.8C13 10.95 10.9 13.3 8 14.2C5.1 13.3 3 10.95 3 7.8V4L8 2Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M8 5.75V10.25M5.75 8H10.25" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
    case "layanan":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <path
            d="M8 13.25C8 13.25 2.5 10.1 2.5 5.95C2.5 4.2 3.85 2.9 5.5 2.9C6.55 2.9 7.45 3.45 8 4.25C8.55 3.45 9.45 2.9 10.5 2.9C12.15 2.9 13.5 4.2 13.5 5.95C13.5 10.1 8 13.25 8 13.25Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mcu":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <path
            d="M2 8.25H4.5L6.25 4.5L9.25 11.75L11.25 8.25H14"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "lokasi":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <path
            d="M8 13.75C8 13.75 12.25 9.95 12.25 6.5A4.25 4.25 0 1 0 3.75 6.5C3.75 9.95 8 13.75 8 13.75Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="6.5" r="1.4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "kontak":
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <path
            d="M4.2 2.5H6.3L7.2 5.2L5.7 6.2C6.45 7.75 7.75 9.05 9.3 9.8L10.3 8.3L13 9.2V11.3C13 12.2 12.25 12.95 11.35 12.95C6.75 12.65 3.35 9.25 3.05 4.65C3.05 3.75 3.35 2.5 4.2 2.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pillIcon}>
          <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.25" />
          <path
            d="M6.4 6.25A1.65 1.65 0 0 1 9.6 6.8C9.6 7.8 8 8.05 8 9.15"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="8" cy="11.2" r="0.65" fill="currentColor" />
        </svg>
      );
  }
}

interface ChatMessage {
  id: number;
  sender: "user" | "assistant";
  text: string;
  link?: ChatLink;
  isEmergency?: boolean;
  emergencyTelHref?: string;
  showWhatsAppCta?: boolean;
  excludeFromHistory?: boolean;
}

interface ChatApiPayload {
  answer?: unknown;
  isEmergency?: unknown;
  link?: unknown;
  emergencyTelHref?: unknown;
  showWhatsAppCta?: unknown;
  error?: unknown;
}

function parseValidLink(raw: unknown): ChatLink | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const candidate = raw as { href?: unknown; label?: unknown };
  if (typeof candidate.href !== "string" || typeof candidate.label !== "string") return undefined;
  if (!candidate.href.startsWith("/") || candidate.href.startsWith("//")) return undefined;
  return { href: candidate.href, label: candidate.label };
}

// Opened directly from the bottom-right MelindaLivingLauncher; parent owns `open` & focus return.
export function MelindaChatWidget({ open: isOpen, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const composeInputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const nextIdRef = useRef(1);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [followupReadyPhone, setFollowupReadyPhone] = useState<string | null>(null);
  const [welcomeLook, setWelcomeLook] = useState({ x: 0, y: 0 });

  const hasMessages = messages.length > 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      abortRef.current?.abort();
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0 || isSending) {
      logEndRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [messages.length, isSending]);

  const handleClose = onClose;

  const handleResetChat = () => {
    abortRef.current?.abort();
    setIsSending(false);
    setMessages([]);
    composeInputRef.current?.focus();
  };

  const handleWelcomePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    setWelcomeLook({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const pushTopicReply = (question: string, topicKey: TopicKey) => {
    const { answer, href, label } = TOPICS[topicKey];
    const userId = nextIdRef.current++;
    const botId = nextIdRef.current++;
    setMessages((prev) => [
      ...prev,
      { id: userId, sender: "user", text: question },
      { id: botId, sender: "assistant", text: answer, link: { href, label } },
    ]);
  };

  const handleComposeSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question || isSending) return;

    if (detectEmergencyRedFlag(question).isEmergency) {
      const emergency = buildEmergencyReply();
      const userId = nextIdRef.current++;
      const botId = nextIdRef.current++;
      setMessages((prev) => [
        ...prev,
        { id: userId, sender: "user", text: question, excludeFromHistory: true },
        {
          id: botId,
          sender: "assistant",
          text: emergency.answer,
          link: emergency.link,
          isEmergency: true,
          emergencyTelHref: emergency.emergencyTelHref,
          showWhatsAppCta: false,
          excludeFromHistory: true,
        },
      ]);
      setDraft("");
      composeInputRef.current?.focus();
      return;
    }

    const historyPayload = messages
      .filter((msg) => !msg.excludeFromHistory)
      .slice(-6)
      .map((msg) => ({ role: msg.sender, text: msg.text }));

    const userId = nextIdRef.current++;
    setMessages((prev) => [...prev, { id: userId, sender: "user", text: question }]);
    setDraft("");
    setIsSending(true);
    composeInputRef.current?.focus();

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/melinda-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, history: historyPayload }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as ChatApiPayload | null;

      if (response.status === 429) {
        const rateMsg =
          typeof data?.error === "string"
            ? data.error
            : "Terlalu banyak pesan dalam waktu singkat. Mohon tunggu sebentar sebelum mencoba lagi.";
        const botId = nextIdRef.current++;
        setMessages((prev) => [
          ...prev,
          { id: botId, sender: "assistant", text: rateMsg, excludeFromHistory: true },
        ]);
        return;
      }

      if (!response.ok || !data || typeof data.answer !== "string") {
        throw new Error("Assistant response unavailable");
      }

      const botId = nextIdRef.current++;
      const parsedLink = parseValidLink(data.link);
      const emergencyTelHref =
        typeof data.emergencyTelHref === "string" && data.emergencyTelHref.startsWith("tel:")
          ? data.emergencyTelHref
          : undefined;

      setMessages((prev) => [
        ...prev,
        {
          id: botId,
          sender: "assistant",
          text: data.answer as string,
          ...(parsedLink ? { link: parsedLink } : {}),
          isEmergency: Boolean(data.isEmergency),
          ...(emergencyTelHref ? { emergencyTelHref } : {}),
          showWhatsAppCta: Boolean(data.showWhatsAppCta),
        },
      ]);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      const botId = nextIdRef.current++;
      if (detectEmergencyRedFlag(question).isEmergency) {
        const emergency = buildEmergencyReply();
        setMessages((prev) => [
          ...prev,
          {
            id: botId,
            sender: "assistant",
            text: emergency.answer,
            link: emergency.link,
            isEmergency: true,
            emergencyTelHref: emergency.emergencyTelHref,
            showWhatsAppCta: false,
            excludeFromHistory: true,
          },
        ]);
        return;
      }
      const fallback = buildLocalTopicFallback(question);
      setMessages((prev) => [
        ...prev,
        {
          id: botId,
          sender: "assistant",
          text: fallback.answer,
          link: fallback.link,
          showWhatsAppCta: fallback.showWhatsAppCta,
          excludeFromHistory: true,
        },
      ]);
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setIsSending(false);
    }
  };

  const handleFollowupSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = phone.trim().replace(/[\s()-]/g, "");
    if (!/^\+?\d{8,15}$/.test(normalized)) {
      setPhoneError("Masukkan nomor HP dengan 8–15 digit.");
      return;
    }
    setPhoneError("");
    setFollowupReadyPhone(phone.trim());
    setPhone("");
    setConsent(false);
  };

  const followupWaHref = followupReadyPhone
    ? buildWhatsAppUrl(
        `Halo Personal Assistant RSIA Melinda DHAI Kediri, saya ingin meminta dihubungi kembali di nomor ${followupReadyPhone} untuk informasi layanan rumah sakit.`,
      )
    : "";

  const assistantWaHref = buildWhatsAppUrl(
    "Halo Admission RSIA Melinda DHAI Kediri, saya ingin menanyakan informasi layanan, jadwal dokter, atau tarif rumah sakit.",
  );

  return (
    <dialog
      ref={dialogRef}
      id="melinda-chat"
      className={styles.panel}
      data-active={hasMessages ? "true" : undefined}
      aria-labelledby="melinda-chat-title"
      onClose={handleClose}
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onMouseDown={(event) => {
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <header className={styles.header}>
        <div className={styles.brandLockup}>
          {hasMessages ? (
            <span className={styles.avatarRing}>
              <span className={styles.avatarCrop}>
                <img
                  src={MELINDA_3D_ASSETS.cutout}
                  width={MELINDA_3D_ASSETS.width}
                  height={MELINDA_3D_ASSETS.height}
                  alt=""
                  decoding="async"
                />
              </span>
              <span className={styles.avatarStatus} aria-hidden="true" />
            </span>
          ) : (
            <span className={styles.brandGlyph} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" fill="currentColor" />
                <path
                  d="M12 2.5V21.5M2.5 12H21.5M5.3 5.3L18.7 18.7M18.7 5.3L5.3 18.7"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="12" r="2.2" fill="#ffffff" />
              </svg>
            </span>
          )}
          <div className={styles.headerCopy}>
            <h2 id="melinda-chat-title" className={styles.title}>
              Melinda AI
            </h2>
            {hasMessages ? <p className={styles.subtitle}>RSIA Melinda DHAI Kediri</p> : null}
          </div>
        </div>

        <div className={styles.headerActions}>
          {hasMessages ? (
            <button
              type="button"
              className={styles.resetButton}
              aria-label="Percakapan baru"
              onClick={handleResetChat}
            >
              Baru
            </button>
          ) : null}
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.closeButton}
            aria-label="Tutup chat"
            onClick={handleClose}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.closeIcon}>
              <path
                d="M4.25 4.25L11.75 11.75M11.75 4.25L4.25 11.75"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={styles.content}
        onPointerMove={hasMessages ? undefined : handleWelcomePointerMove}
        onPointerLeave={hasMessages ? undefined : () => setWelcomeLook({ x: 0, y: 0 })}
      >
        <section
          className={styles.welcome}
          aria-labelledby="melinda-chat-welcome-title"
          hidden={hasMessages}
        >
          <div className={styles.orbFrame}>
            {isOpen && !hasMessages ? (
              <MelindaOrb active={isOpen && !hasMessages} pointer={welcomeLook} />
            ) : null}
          </div>
          <h3 id="melinda-chat-welcome-title" className={styles.welcomeTitle}>
            Halo, saya Melinda
          </h3>
          <p className={styles.welcomeSubtitle}>Ada yang bisa saya bantu hari ini?</p>
        </section>

        <div className={styles.log} role="log" aria-label="Percakapan" hidden={!hasMessages}>
          {messages.map((msg) => {
            const hasActions = Boolean(msg.emergencyTelHref || msg.link || msg.showWhatsAppCta);
            return (
              <div
                key={msg.id}
                className={styles.message}
                data-sender={msg.sender}
                data-emergency={msg.isEmergency ? "true" : undefined}
              >
                <p className={styles.messageText}>{msg.text}</p>
                {hasActions ? (
                  <div className={styles.messageActions}>
                    {msg.emergencyTelHref ? (
                      <a href={msg.emergencyTelHref} className={styles.emergencyCallLink}>
                        Telepon IGD {HOSPITAL_INFO.admissionPhone}
                      </a>
                    ) : null}
                    {msg.link ? (
                      <Link
                        href={msg.link.href}
                        className={styles.messageLink}
                        onClick={handleClose}
                      >
                        {msg.link.label}
                      </Link>
                    ) : null}
                    {msg.showWhatsAppCta ? (
                      <a
                        href={assistantWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.waCtaLink}
                      >
                        WhatsApp Admission
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            );
          })}
          {isSending ? (
            <p role="status" aria-live="polite" className={styles.typingIndicator}>
              Melinda sedang menyiapkan jawaban…
            </p>
          ) : null}
          <div ref={logEndRef} />
        </div>
      </div>

      <div className={styles.bottomDock}>
        <section className={styles.topicStripSection} aria-label="Pilih topik">
          <div className={styles.topicStrip}>
            {QUICK_TOPICS.map((item) => (
              <button
                key={item.key}
                type="button"
                data-topic={item.key}
                className={styles.topicPill}
                onClick={() => pushTopicReply(item.label, item.key)}
              >
                <TopicIcon topic={item.key} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        <div className={styles.composerShell}>
          <form
            id="melinda-compose-form"
            className={styles.composeForm}
            onSubmit={handleComposeSubmit}
          >
            <input
              ref={composeInputRef}
              type="text"
              name="message"
              aria-label="Tulis pesan"
              placeholder="Tanyakan jadwal dokter atau layanan…"
              maxLength={300}
              autoComplete="off"
              required
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className={styles.composeInput}
            />
          </form>

          <div className={styles.composerToolbar}>
            <details className={styles.followup}>
              <summary className={styles.followupSummary}>
                <span className={styles.followupPlus} aria-hidden="true">
                  +
                </span>
                <span>Minta dihubungi</span>
              </summary>
              <div className={styles.followupDrawer}>
                <form className={styles.followupForm} onSubmit={handleFollowupSubmit}>
                  <p className={styles.followupNote}>
                    Nomor tidak disimpan di server situs; konfirmasi dilanjutkan langsung melalui
                    WhatsApp resmi Admission RSIA Melinda.
                  </p>
                  <label htmlFor="melinda-chat-phone" className={styles.followupLabel}>
                    Nomor HP / WhatsApp
                  </label>
                  <input
                    id="melinda-chat-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="Contoh: 0812 0000 0000"
                    maxLength={24}
                    autoComplete="off"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (phoneError) setPhoneError("");
                    }}
                    className={styles.followupInput}
                  />
                  {phoneError ? (
                    <p role="alert" className={styles.followupAlert}>
                      {phoneError}
                    </p>
                  ) : null}
                  <label className={styles.followupConsent}>
                    <input
                      name="consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span>
                      Saya setuju tim Admission RSIA Melinda menghubungi nomor ini melalui WhatsApp
                      untuk menindaklanjuti permintaan saya.
                    </span>
                  </label>
                  <button type="submit" className={styles.followupSubmit}>
                    Siapkan Pesan WhatsApp
                  </button>
                  {followupReadyPhone ? (
                    <>
                      <p role="status" className={styles.followupStatus}>
                        Nomor {followupReadyPhone} siap diteruskan ke WhatsApp Admission (tidak
                        disimpan di server).
                      </p>
                      <a
                        href={followupWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handlePiiSafeWhatsAppClick}
                        className={styles.followupWaLink}
                      >
                        Lanjut ke WhatsApp Admission
                      </a>
                    </>
                  ) : null}
                </form>
              </div>
            </details>

            <button
              type="submit"
              form="melinda-compose-form"
              disabled={isSending}
              aria-label={isSending ? "Mengirim" : "Kirim"}
              data-ready={draft.trim().length > 0 ? "true" : undefined}
              className={styles.sendButton}
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.sendIcon}>
                <path
                  d="M8 12.25V3.75M4.25 7.25L8 3.5L11.75 7.25"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <p className={styles.composeNotice}>
          Darurat hubungi IGD 24 Jam {HOSPITAL_INFO.admissionPhone}
        </p>
      </div>
    </dialog>
  );
}
