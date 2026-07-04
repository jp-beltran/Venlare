import { teamStats } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function TeamSection() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Quem está por trás"
          title={
            <>
              Uma equipe pequena,
              <br />
              focada no seu resultado.
            </>
          }
          subtitle="Não somos uma agência com 50 funcionários onde seu projeto some numa fila. Somos especialistas em sites para saúde que tratam cada projeto como se fosse o único."
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
          <article className="flex flex-col gap-5 rounded-[20px] border border-brand/20 bg-panel p-8 md:flex-row">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-linear-to-br from-brand-deep to-brand text-base font-extrabold tracking-wider text-white">
              VE
            </div>
            <div>
              <h3 className="mb-1 text-[17px] font-bold text-copy">Time Venlare</h3>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.05em] text-brand">
                Design · Desenvolvimento · SEO
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted">
                Construímos sites para profissionais de saúde que precisam aparecer no Google e converter
                visitantes em pacientes. Cada projeto é entregue com prazo real, comunicação direta e sem
                surpresas no preço. É assim que trabalhamos — sem exceção.
              </p>
              <div className="flex flex-wrap gap-2">
                {["SEO local", "Saúde digital", "Entrega em 15 dias"].map((badge) => (
                  <span className="rounded-full border border-gold/20 bg-gold/8 px-3 py-1 text-[11px] font-semibold text-gold" key={badge}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <div className="grid grid-cols-2 gap-3">
            {teamStats.map((stat) => (
              <article
                className="rounded-2xl border border-white/7 bg-panel px-5 py-6 transition-colors hover:border-brand/30"
                key={stat.label}
              >
                <div className="mb-2 text-[38px] font-extrabold leading-none tracking-[-0.05em] text-brand">
                  {stat.value}
                  <span className="text-[22px] font-semibold text-gold">{stat.suffix}</span>
                </div>
                <div className="text-[13px] leading-normal text-muted">{stat.label}</div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
