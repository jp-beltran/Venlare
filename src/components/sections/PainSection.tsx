import { painPoints } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function PainSection() {
  return (
    <section className="bg-linear-to-b from-night to-brand-deep/4 py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="O problema"
          title={
            <>
              Você é excelente no que faz.
              <br />
              Seus pacientes precisam te encontrar primeiro.
            </>
          }
          subtitle="A maioria das clínicas depende só de indicação. Mas seus concorrentes aparecem no Google. E você não."
        />

        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-[20px] border border-white/5 bg-white/5 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((item) => (
            <article
              className="relative border-t-2 border-transparent bg-night p-5 transition-colors before:absolute before:top-[-2px] before:left-0 before:h-0.5 before:w-full before:bg-linear-to-r before:from-brand-deep before:via-brand before:to-gold hover:bg-panel md:p-7"
              key={item.number}
            >
              <div className="mb-3 text-[28px] font-extrabold leading-none tracking-[-0.05em] text-brand md:text-4xl">
                {item.number}
              </div>
              <h3 className="mb-2 text-[13px] font-semibold text-copy md:text-[15px]">{item.title}</h3>
              <p className="text-xs leading-relaxed text-muted md:text-[13px]">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
