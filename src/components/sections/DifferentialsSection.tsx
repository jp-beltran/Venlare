import { differentials } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function DifferentialsSection() {
  return (
    <section className="bg-night-soft py-12 md:py-16">
      <Container>
        <SectionHeader
          tag="Por que a Venlare"
          title={
            <>
              A diferença está
              <br />
              em como a gente trabalha.
            </>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {differentials.map((item) => (
            <article
              className={`relative overflow-hidden rounded-[18px] border border-t-2 border-white/6 bg-panel p-5 pl-8 transition-colors before:absolute before:top-[20%] before:bottom-[20%] before:left-0 before:w-0.75 before:rounded-r before:bg-linear-to-b before:from-brand-deep before:to-brand hover:border-brand/25 md:p-7 md:pl-8 ${item.className}`}
              key={item.title}
            >
              <div className="mb-3.5 text-2xl">{item.icon}</div>
              <h3 className="mb-2.5 text-base font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
