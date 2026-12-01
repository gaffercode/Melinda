"use client";

import { useState, type ReactNode } from "react";

export function OximeterFigureControl({ children }: { children: ReactNode }) {
  const [highlighted, setHighlighted] = useState(false);
  return (
    <div className="oximeter-control" data-highlighted={highlighted}>
      {children}
      <button type="button" aria-pressed={highlighted} className="patient-copy"
        onClick={() => setHighlighted((value) => !value)}>
        Sorot jalur cahaya
      </button>
    </div>
  );
}
