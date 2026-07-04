import { processSteps, whatsappLinks } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { WhatsAppButton } from "../common/WhatsAppButton";

export function ProcessSection() {
  return (
    <section id="processo" className="bg-night-soft py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Como funciona"
          title={
            <>
              Do primeiro contato ao site no ar
              <br />
              em dias, não em meses.
            </>
          }
        />

        <div className="relative mt-8 flex flex-col md:mt-14">
          <div className="absolute top-0 bottom-0 left-[23px] w-px bg-linear-to-b from-transparent via-brand to-transparent" />
          {processSteps.map((item) => (
            <article
              className="relative grid grid-cols-[46px_1fr] items-start gap-4 border-b border-white/4 py-5 last:border-b-0 md:grid-cols-[46px_1fr_auto] md:gap-8 md:py-7"
              key={item.step}
            >
              <div className="relative z-10 flex size-[46px] shrink-0 items-center justify-center rounded-full border border-brand/30 bg-panel text-base font-extrabold text-brand">
                {item.step}
              </div>
              <div className="pt-2 text-left">
                <h3 className="mb-1.5 text-sm font-semibold text-copy md:text-[17px]">{item.title}</h3>
                <p className="text-[13px] leading-relaxed text-muted md:text-sm">{item.description}</p>
              </div>
              <span className="hidden self-center whitespace-nowrap rounded-full border border-gold/20 bg-gold/8 px-2.5 py-1 text-xs font-medium text-gold md:inline-block">
                {item.time}
              </span>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <WhatsAppButton href={whatsappLinks.start} className="px-7 py-3.5 text-[15px]">
            Quero começar agora
          </WhatsAppButton>
          <p className="mt-2.5 text-[13px] text-subtle">Resposta em até 1 hora útil. Sem compromisso.</p>
        </div>
      </Container>
    </section>
  );
}
