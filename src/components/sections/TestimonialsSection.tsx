import { testimonials } from "../../data/content";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="bg-night-soft py-12 md:py-16">
      <Container>
        <SectionHeader tag="Quem já confiou" title="O que dizem nossos clientes." />

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              className="flex flex-col gap-4 rounded-[18px] border border-white/7 bg-panel p-7 transition-colors hover:border-brand/30"
              key={testimonial.name}
            >
              <div className="text-[15px] tracking-[0.14em] text-gold">★★★★★</div>
              <p className="flex-1 text-[15px] leading-relaxed text-muted italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-brand-deep to-brand text-[13px] font-bold text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-copy">{testimonial.name}</div>
                  <div className="mt-0.5 text-xs text-subtle">{testimonial.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
