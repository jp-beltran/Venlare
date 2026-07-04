import type { ReactNode } from "react";

interface GhostLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function GhostLink({ href, children, className = "" }: GhostLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-6 py-4 text-[15px] font-medium text-muted no-underline transition duration-200 hover:border-brand/40 hover:text-copy ${className}`.trim()}
    >
      {children}
    </a>
  );
}
