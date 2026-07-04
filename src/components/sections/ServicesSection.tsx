import { services } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function ServicesSection() {
  return (
    <section id="servicos" className="bg-linear-to-b from-night-soft to-gold/3 py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="O que entregamos"
          title={
            <>
              Tudo que sua clínica precisa
              <br />
              para crescer online.
            </>
          }
          subtitle="Sem enrolação. Sem meses de espera. Com resultado real."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {services.map((service) => (
            <article
              className={`relative overflow-hidden rounded-[18px] border border-white/6 bg-panel p-7 transition duration-200 before:absolute before:top-0 before:left-0 before:h-0.5 before:w-full before:bg-linear-to-r before:opacity-100 hover:-translate-y-0.5 ${service.cardClassName ?? ""} ${service.accentClassName}`}
              key={service.title}
            >
              <div className={`mb-4 flex size-12 items-center justify-center rounded-xl text-[22px] ${service.iconClassName}`}>
                {service.icon}
              </div>
              <h3 className="mb-2.5 text-[17px] font-semibold text-copy">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{service.description}</p>
              <span
                className={`mt-4 inline-block rounded-full border px-3 py-1 text-[11px] font-semibold ${service.badgeClassName ?? "border-green-400/20 bg-green-400/10 text-green-400"}`}
              >
                {service.badge}
              </span>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
