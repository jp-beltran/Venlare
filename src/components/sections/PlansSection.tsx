import { plans } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function PlansSection() {
  return (
    <section id="planos" className="py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Investimento"
          title={
            <>
              Preço claro desde o início.
              <br />
              Sem surpresas.
            </>
          }
          subtitle="Parcelamento em até 3x. Primeiro mês de manutenção gratuito em qualquer plano."
        />

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-brand/20 bg-linear-to-br from-brand-deep/15 to-gold/8 p-6 md:flex-row md:items-center md:justify-between md:gap-6 md:px-8">
          <div className="flex items-center gap-4">
            <div className="size-2.5 shrink-0 animate-pulse rounded-full bg-red-500" />
            <div>
              <div className="text-[15px] font-semibold text-copy">Oferta de lançamento ativa</div>
              <div className="mt-0.5 text-[13px] text-muted">
                Estamos abrindo apenas 3 vagas com condição especial de inauguração.
              </div>
            </div>
          </div>
          <div className="flex gap-1.5">
            <div className="size-7 rounded-md border border-brand bg-brand/50" />
            <div className="size-7 rounded-md border border-brand bg-brand/50" />
            <div className="size-7 rounded-md border border-brand/30 bg-brand/15" />
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              className={`relative flex flex-col rounded-[20px] border p-8 ${plan.isFeatured ? "border-brand/40 bg-linear-to-br from-brand-deep/15 to-panel" : "border-white/7 bg-panel"}`}
              key={plan.name}
            >
              {plan.isFeatured ? (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-linear-to-br from-brand-deep to-brand px-4.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.05em] text-white">
                  Mais escolhido
                </div>
              ) : null}
              <div className="mb-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-brand">{plan.name}</div>
              <div className="mb-1.5 text-sm text-muted">a partir de</div>
              <div className="mb-1.5 text-[42px] font-extrabold leading-none tracking-[-0.04em] text-copy">
                {plan.price}
              </div>
              <p className="mb-6 border-b border-white/6 pb-6 text-sm leading-relaxed text-muted">{plan.description}</p>
              <ul className="flex flex-1 list-none flex-col gap-2.5 p-0">
                {plan.features.map((feature) => (
                  <li className="flex items-start gap-2.5 text-sm text-gray-300 before:mt-px before:font-bold before:text-brand before:content-['✓']" key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={plan.href}
                className={`mt-7 block w-full rounded-[10px] p-3.5 text-center text-[15px] font-semibold no-underline transition duration-200 ${
                  plan.buttonClassName === "filled"
                    ? "bg-linear-to-br from-brand-deep to-brand text-white hover:-translate-y-px hover:opacity-90"
                    : "border border-brand/35 text-brand hover:bg-brand/8"
                }`}
              >
                Quero este plano
              </a>
            </article>
          ))}
        </div>

        <div className="mt-5 text-center text-sm text-subtle">
          Todos os planos incluem <strong className="text-gold">1 mês de manutenção gratuita</strong> e
          parcelamento em até 3x.
        </div>
      </Container>
    </section>
  );
}
