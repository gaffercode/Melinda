"use client";

// Adapted from https://easeui.dev/r/copy-button. MIT, see ./LICENSE.md.
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState("");
  const copied = status === "Alamat disalin";

  return (
    <button
      type="button"
      aria-label="Salin alamat"
      className="patient-copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setStatus("Alamat disalin");
        } catch {
          setStatus("Alamat gagal disalin");
        }
      }}
    >
      <span className="grid place-items-center" aria-hidden="true">
        <Copy className="patient-copy-icon h-4 w-4" data-visible={!copied} />
        <Check className="patient-copy-icon h-4 w-4" data-visible={copied} />
      </span>
      <span aria-hidden="true">{copied ? status : "Salin alamat"}</span>
      <span role="status" className="sr-only">{status}</span>
    </button>
  );
}
