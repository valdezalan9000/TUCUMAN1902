import type { ReactNode } from "react";

type BadgeTone = "celeste" | "success" | "warning" | "neutral";

function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export { Badge };
