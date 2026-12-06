"use client";

import Link from "next/link";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { buildWhatsAppUrl, HOSPITAL_INFO } from "@/data/hospitals";
import { MELINDA_3D_ASSETS } from "@/lib/melinda-3d-shader";
import { buildEmergencyReply, detectEmergencyRedFlag } from "@/lib/melinda-chat-guard";
import {
  buildLocalTopicFallback,
  type ChatLink,
  TOPICS,
  type TopicKey,
} from "@/lib/melinda-chat-topics";
import { Melinda3dPortrait } from "./Melinda3dPortrait";
import styles from "./MelindaChatWidget.module.css";

const PRIMARY_TOPICS: ReadonlyArray<{ key: TopicKey; label: string; href: string }> = [
  { key: "jadwal", label: "Jadwal dokter", href: "/jadwal-dokter" },
  { key: "daftar", label: "Pendaftaran", href: "/daftar-online" },
  { key: "layanan", label: "Layanan", href: "/pusat-unggulan" },
  { key: "kontak", label: "Hubungi Melinda", href: "/hubungi-kami" },
];

const MORE_TOPICS: ReadonlyArray<{ key: TopicKey; label: string; href: string }> = [
  { key: "lokasi", label: "Lokasi RS", href: "/rumah-sakit" },
  { key: "bpjs", label: "BPJS", href: "/bpjs" },
  { key: "mcu", label: "Medical check-up", href: "/mcu" },
  { key: "faq", label: "FAQ", href: "/faqs" },
];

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
  const [welcomeHovered, setWelcomeHovered] = useState(false);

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
        <div className={styles.headerCopy}>
          <h2 id="melinda-chat-title" className={styles.title}>
            Chat dengan Melinda
          </h2>
          <p className={styles.subtitle}>Asisten virtual AI · RSIA Melinda</p>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          className={styles.closeButton}
          aria-label="Tutup chat"
          onClick={handleClose}
        >
          &times;
        </button>
      </header>

      <div className={styles.content}>
        <section
          className={styles.welcome}
          aria-labelledby="melinda-chat-welcome-title"
          hidden={hasMessages}
          onPointerMove={handleWelcomePointerMove}
          onPointerEnter={() => setWelcomeHovered(true)}
          onPointerLeave={() => {
            setWelcomeHovered(false);
            setWelcomeLook({ x: 0, y: 0 });
          }}
        >
          <div className={styles.welcomeCopy}>
            <span className={styles.welcomeBadge}>Asisten Virtual AI</span>
            <h3 id="melinda-chat-welcome-title">
              Halo, saya
              <br />
              Melinda.
            </h3>
            <p>Siap bantu info jadwal dokter, layanan RS, hingga BPJS.</p>
          </div>
          <div className={styles.welcomePortraitWrap}>
            <div className={styles.welcomeGlow} aria-hidden="true" />
            {isOpen && !hasMessages ? (
              <Melinda3dPortrait
                active={isOpen && !hasMessages}
                hovered={welcomeHovered}
                lookTarget={welcomeLook}
                className={styles.welcomePortrait}
                alt="Karakter 3D Melinda"
              />
            ) : null}
          </div>
        </section>

        <div className={styles.log} role="log" aria-label="Percakapan">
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

        <section className={styles.topics} aria-label="Pilih topik">
          <div className={styles.quickGrid}>
            {PRIMARY_TOPICS.map((item) => (
              <button
                key={item.key}
                type="button"
                data-topic={item.key}
                className={styles.topicButton}
                onClick={() => pushTopicReply(item.label, item.key)}
              >
                <span>{item.label}</span>
                <span className={styles.topicArrow} aria-hidden="true">
                  &rsaquo;
                </span>
              </button>
            ))}
          </div>

          <details className={styles.moreDetails}>
            <summary className={styles.moreSummary}>Topik lainnya</summary>
            <div className={styles.quickGrid}>
              {MORE_TOPICS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  data-topic={item.key}
                  className={styles.topicButton}
                  onClick={() => pushTopicReply(item.label, item.key)}
                >
                  <span>{item.label}</span>
                  <span className={styles.topicArrow} aria-hidden="true">
                    &rsaquo;
                  </span>
                </button>
              ))}
            </div>
          </details>

          <details className={styles.followup}>
            <summary className={styles.followupSummary}>Minta dihubungi</summary>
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
                <p role="alert" className={styles.followupNote}>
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
              <button type="submit" className={styles.sendButton}>
                Siapkan Pesan WhatsApp
              </button>
              {followupReadyPhone ? (
                <>
                  <p role="status" className={styles.followupStatus}>
                    Nomor {followupReadyPhone} siap diteruskan ke WhatsApp Admission (tidak disimpan
                    di server).
                  </p>
                  <a
                    href={followupWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.followupWaLink}
                  >
                    Lanjut ke WhatsApp Admission
                  </a>
                </>
              ) : null}
            </form>
          </details>
        </section>
      </div>

      <div className={styles.composeFooter}>
        <p className={styles.composeNotice}>
          Dibantu AI untuk info layanan RS. Jangan tulis NIK/No. RM; darurat hubungi IGD{" "}
          {HOSPITAL_INFO.admissionPhone}.
        </p>
        <form className={styles.compose} onSubmit={handleComposeSubmit}>
          <input
            ref={composeInputRef}
            type="text"
            name="message"
            aria-label="Tulis pesan"
            placeholder="Tulis pertanyaan…"
            maxLength={300}
            autoComplete="off"
            required
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className={styles.composeInput}
          />
          <button type="submit" disabled={isSending} className={styles.sendButton}>
            {isSending ? "Mengirim" : "Kirim"}
          </button>
        </form>
      </div>
    </dialog>
  );
}
