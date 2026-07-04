import { specialties } from "../../data/content";
import { Container } from "../common/Container";

export function TrustSection() {
  return (
    <div className="border-y border-brand/12 bg-brand/4 py-7">
      <Container>
        <div className="flex flex-col items-center justify-center gap-3 md:flex-row md:gap-6">
          <span className="text-center text-[11px] uppercase tracking-[0.14em] text-subtle">
            Atendemos
          </span>
          <div className="hidden h-5 w-px bg-white/10 md:block" />
          <div className="flex flex-wrap items-center justify-center">
            {specialties.map((specialty) => (
              <span
                className="border-r border-white/8 px-3 py-1.5 text-xs font-semibold tracking-[-0.01em] text-copy/70 last:border-r-0 hover:text-copy md:px-4 md:text-[13px]"
                key={specialty}
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
