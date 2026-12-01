import { ViewTransition } from "react";

// A template remounts on every route change (not on ?tab= or #hash changes), so the old page
// fades out and the new one fades in. Header and footer live in the layout and stay put.
// The animation itself is the `page-fade-*` block in globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-fade-in" exit="page-fade-out" default="none">
      {children}
    </ViewTransition>
  );
}
