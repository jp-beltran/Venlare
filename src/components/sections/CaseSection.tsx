import { caseMetrics, whatsappLinks } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { WhatsAppButton } from "../common/WhatsAppButton";

export function CaseSection() {
  return (
    <section className="bg-linear-to-b from-brand-deep/4 to-night py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Case real"
          title={
            <>
              Resultado concreto para
              <br />
              uma clínica real.
            </>
          }
        />

        <div className="mt-14 overflow-hidden rounded-3xl border border-brand/20 bg-panel">
          <div className="grid gap-5 bg-linear-to-br from-brand-deep/20 to-gold/8 p-5 md:grid-cols-2 md:gap-8 md:p-9">
            <div>
              <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                Vínculo Odontologia · Uberlândia, MG
              </div>
              <h3 className="text-lg font-extrabold leading-tight tracking-[-0.03em] text-copy md:text-2xl">
                De dependente de indicações a receber pacientes pelo Google em 60 dias
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-muted md:text-sm">
                A clínica dependia quase exclusivamente de indicações e do Instagram. Desenvolvemos um site
                otimizado para SEO local com integração direta via WhatsApp. Em menos de dois meses, novos
                pacientes começaram a chegar pelo Google, sem investir em anúncios.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {caseMetrics.map((metric) => (
                <div className="rounded-xl border border-brand/15 bg-night/60 p-3.5 text-center md:p-4" key={metric.label}>
                  <div className="text-[22px] font-extrabold tracking-[-0.03em] text-brand md:text-[28px]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-muted">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-white/5 px-5 py-4 md:flex-row md:items-center md:px-9 md:py-5">
            {["SEO local", "WhatsApp integrado", "Design responsivo"].map((tag) => (
              <span className="rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-medium text-gold" key={tag}>
                {tag}
              </span>
            ))}
            <span className="text-xs text-muted md:ml-auto md:text-sm">
              <strong className="text-copy">Vínculo Odontologia Integrada</strong> · Uberlândia
            </span>
          </div>
        </div>

        <div className="mt-9 text-center">
          <WhatsAppButton href={whatsappLinks.case} className="inline-flex">
            Quero esse resultado para minha clínica
          </WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}
