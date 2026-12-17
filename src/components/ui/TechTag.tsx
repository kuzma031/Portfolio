import type { ReactNode } from "react";

export function TechTag({ children }: { children: ReactNode }) {
  return (
    <span className="font-label text-label-sm text-light-on-surface bg-light-surface-container-lowest border border-light-outline-variant rounded-sm px-2 py-0.5">
      {children}
    </span>
  );
}