import Link from "next/link";
import type { ReactNode } from "react";

/** Inline markup used in lib/blog.ts: [label](href) links and **bold**. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+(?:\([^)]*\)[^)\s]*)*)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) {
      out.push(<strong key={k++} className="font-semibold text-navy-900">{m[3]}</strong>);
    } else {
      const [, label, href] = m;
      const cls = "font-semibold text-brand-red underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red";
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href} className={cls}>{label}</Link>
        ) : (
          <a key={k++} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {label}
          </a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
