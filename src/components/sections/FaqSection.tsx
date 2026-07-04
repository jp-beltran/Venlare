import { faqs } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function FaqSection() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Dúvidas frequentes"
          title={
            <>
              Perguntas que todo cliente
              <br />
              faz antes de começar.
            </>
          }
        />

        <div className="mt-12 flex flex-col overflow-hidden rounded-[18px] border border-white/7">
          {faqs.map((faq) => (
            <details className="group border-b border-white/6 bg-panel last:border-b-0" key={faq.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-copy transition-colors marker:hidden group-open:text-brand md:px-7 md:py-5 md:text-[15px] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="shrink-0 text-[22px] font-light text-brand transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[13px] leading-relaxed text-muted md:px-7 md:pb-6 md:text-sm">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
