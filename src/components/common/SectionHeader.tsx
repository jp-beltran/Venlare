import type { ReactNode } from "react";

interface SectionHeaderProps {
  tag: string;
  title: ReactNode;
  subtitle?: string;
}

export function SectionHeader({ tag, title, subtitle }: SectionHeaderProps) {
  return (
    <>
      <div className="mb-5 inline-block rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand">
        {tag}
      </div>
      <h2 className="text-center text-[26px] font-extrabold leading-[1.3] tracking-[-0.03em] text-copy md:text-left md:text-[clamp(28px,4vw,44px)] md:leading-[1.1]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 text-center text-[15px] leading-[1.8] text-muted md:mt-4 md:text-left md:text-[17px] md:leading-[1.7]">
          {subtitle}
        </p>
      ) : null}
    </>
  );
}
