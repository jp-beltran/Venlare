import type { ReactNode } from "react";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface WhatsAppButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export function WhatsAppButton({ href, children, className = "" }: WhatsAppButtonProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-bold text-white no-underline shadow-[0_0_40px_rgba(37,211,102,0.25)] transition duration-200 hover:-translate-y-0.5 hover:opacity-95 md:px-8 md:py-4 md:text-base [&>svg]:size-[18px] md:[&>svg]:size-[22px] ${className}`.trim()}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}
