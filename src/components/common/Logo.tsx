interface LogoProps {
  compact?: boolean;
}

export function Logo({ compact = false }: LogoProps) {
  if (compact) {
    return (
      <div className="mb-1 flex items-baseline text-xl font-semibold tracking-[-0.02em]">
        <span className="font-bold text-gold">V</span>
        <span className="font-light text-copy">enlare</span>
      </div>
    );
  }

  return (
    <a
      href="#"
      className="flex items-baseline text-[26px] font-semibold tracking-[-0.02em] no-underline"
      aria-label="Venlare"
    >
      <div className="flex flex-col">
        <div>
          <span className="font-bold text-gold">V</span>
          <span className="font-light text-copy">enlare</span>
        </div>
        <span className="mt-0.5 block h-0.5 w-[18px] rounded-full bg-linear-to-r from-gold to-gold-light" />
      </div>
    </a>
  );
}
