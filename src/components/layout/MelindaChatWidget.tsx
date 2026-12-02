"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { HOSPITAL_INFO, buildWhatsAppUrl } from "@/data/hospitals";
import { MelindaPortraitMotion } from "./MelindaPortraitMotion";
import styles from "./MelindaChatWidget.module.css";

const LOGO_MARK_SRC = "/media/brand/logo-melinda-chat.png";
const PORTRAIT_SRC = "/media/blog/melinda-medical-check-up.webp";

type TopicKey =
  | "jadwal"
  | "daftar"
  | "layanan"
  | "lokasi"
  | "bpjs"
  | "mcu"
  | "faq"
  | "igd"
  | "kontak";

interface TopicReply {
  answer: string;
  href: string;
  label: string;
}

const TOPICS: Record<TopicKey, TopicReply> = {
  jadwal: {
    answer: "Cek jadwal praktik dan profil dokter di halaman Jadwal Dokter.",
    href: "/jadwal-dokter",
    label: "Buka Jadwal Dokter",
  },
  daftar: {
    answer: "Anda bisa memulai pendaftaran kunjungan dari halaman Daftar Online.",
    href: "/daftar-online",
    label: "Buka Daftar Online",
  },
  layanan: {
    answer: "Informasi layanan pilihan tersedia di halaman Pusat Unggulan RSIA Melinda.",
    href: "/pusat-unggulan",
    label: "Lihat Pusat Unggulan",
  },
  lokasi: {
    answer:
      "Lihat alamat lengkap (Jl. Balowerti II No. 59 Kota Kediri) dan unit layanan di halaman Rumah Sakit Melinda.",
    href: "/rumah-sakit",
    label: "Lihat Lokasi Rumah Sakit",
  },
  bpjs: {
    answer: "Informasi administrasi BPJS Kesehatan dan penjaminan tersedia di halaman BPJS Melinda.",
    href: "/bpjs",
    label: "Buka Informasi BPJS",
  },
  mcu: {
    answer: "Lihat pilihan paket pemeriksaan di katalog Medical Check-Up & PrimeCare Melinda.",
    href: "/mcu",
    label: "Lihat Paket Medical Check-Up",
  },
  faq: {
    answer: "Temukan jawaban untuk pertanyaan yang sering diajukan pengunjung RSIA Melinda.",
    href: "/faqs",
    label: "Buka FAQ Melinda",
  },
  igd: {
    answer: `Untuk kondisi gawat darurat, segera hubungi IGD & Ambulance 24 Jam RSIA Melinda di ${HOSPITAL_INFO.admissionPhone}.`,
    href: "/hubungi-kami",
    label: "Info IGD 24 Jam & Kontak",
  },
  kontak: {
    answer: "Untuk pertanyaan lainnya, silakan hubungi tim RSIA Melinda melalui halaman kontak resmi.",
    href: "/hubungi-kami",
    label: "Hubungi Melinda",
  },
};

const PRIMARY_TOPICS: ReadonlyArray<{ key: TopicKey; label: string }> = [
  { key: "jadwal", label: "Jadwal dokter" },
  { key: "daftar", label: "Pendaftaran" },
  { key: "layanan", label: "Layanan" },
  { key: "kontak", label: "Hubungi Melinda" },
];

const MORE_TOPICS: ReadonlyArray<{ key: TopicKey; label: string }> = [
  { key: "lokasi", label: "Lokasi RS" },
  { key: "bpjs", label: "BPJS" },
  { key: "mcu", label: "Medical check-up" },
  { key: "faq", label: "FAQ" },
];

interface ChatMessage {
  id: number;
  sender: "user" | "assistant";
  text: string;
  link?: { href: string; label: string };
}

function resolveTopicFromText(question: string): TopicKey {
  const value = question.toLocaleLowerCase("id");
  if (/\b(igd|darurat|ambulance|ambulans|emergency)\b/.test(value)) return "igd";
  if (/\bbpjs\b/.test(value)) return "bpjs";
  if (/\b(mcu|medical check[ -]?up)\b/.test(value)) return "mcu";
  if (/\b(lokasi|alamat|rute|parkir|peta)\b/.test(value)) return "lokasi";
  if (/\b(faq|pertanyaan umum)\b/.test(value)) return "faq";
  if (/\b(daftar|mendaftar|pendaftaran|registrasi)\b/.test(value)) return "daftar";
  if (/\b(jadwal|dokter|praktik)\b/.test(value)) return "jadwal";
  if (/\b(layanan|fasilitas)\b/.test(value)) return "layanan";
  return "kontak";
}

export function MelindaChatWidget() {
  const launcherRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const composeInputRef = useRef<HTMLInputElement>(null);
  const logEndRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [followupReadyPhone, setFollowupReadyPhone] = useState<string | null>(null);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (messages.length > 0) {
      logEndRef.current?.scrollIntoView({ block: "nearest" });
    }
  }, [messages.length]);

  const handleClose = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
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

  const handleComposeSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = draft.trim();
    if (!question) return;
    pushTopicReply(question, resolveTopicFromText(question));
    setDraft("");
    composeInputRef.current?.focus();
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

  return (
    <>
      <button
        ref={launcherRef}
        type="button"
        data-melinda-chat-launcher
        className={styles.launcher}
        aria-haspopup="dialog"
        aria-controls="melinda-chat"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
      >
        <img
          src={LOGO_MARK_SRC}
          width={362}
          height={347}
          alt=""
          className={styles.launcherMark}
          decoding="async"
        />
        <span className={styles.launcherLabel}>Chat dengan Melinda</span>
      </button>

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
          <img
            className={styles.brandMark}
            src={LOGO_MARK_SRC}
            width={25}
            height={24}
            alt=""
            decoding="async"
          />
          <span className={styles.avatar}>
            <img src={PORTRAIT_SRC} width={1672} height={941} alt="" decoding="async" />
          </span>
          <div>
            <h2 id="melinda-chat-title" className={styles.title}>
              Chat dengan Melinda
            </h2>
            <p className={styles.subtitle}>Asisten virtual RSIA Melinda</p>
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
          >
            <div className={styles.welcomeImage}>
              <img
                src={PORTRAIT_SRC}
                width={1672}
                height={941}
                alt="Karakter Melinda"
                decoding="async"
              />
              <MelindaPortraitMotion
                src={PORTRAIT_SRC}
                playing={isOpen && !hasMessages}
                className={styles.portraitPlayer}
              />
            </div>
            <div className={styles.welcomeCopy}>
              <h3 id="melinda-chat-welcome-title">
                Halo, saya
                <br />
                Melinda.
              </h3>
              <p>Apa yang bisa saya bantu hari ini?</p>
            </div>
          </section>

          <div className={styles.log} role="log" aria-label="Percakapan">
            {messages.map((msg) => (
              <p key={msg.id} className={styles.message} data-sender={msg.sender}>
                {msg.text}
                {msg.link ? (
                  <>
                    <br />
                    <Link
                      href={msg.link.href}
                      className={styles.messageLink}
                      onClick={handleClose}
                    >
                      {msg.link.label}
                    </Link>
                  </>
                ) : null}
              </p>
            ))}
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
                      Nomor {followupReadyPhone} siap diteruskan ke WhatsApp Admission (tidak
                      disimpan di server).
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
          <button type="submit" className={styles.sendButton}>
            Kirim
          </button>
        </form>
      </dialog>
    </>
  );
}
