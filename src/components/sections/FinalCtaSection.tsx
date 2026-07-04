import { whatsappLinks } from "../../data/content";
import { Container } from "../common/Container";
import { GhostLink } from "../common/GhostLink";
import { WhatsAppButton } from "../common/WhatsAppButton";

export function FinalCtaSection() {
  return (
    <section className="px-0 pt-24 pb-[120px]">
      <Container>
        <div className="relative overflow-hidden rounded-[28px] border border-brand/25 bg-panel px-6 py-10 text-center before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(124,58,237,0.2),transparent)] after:absolute after:-right-[50px] after:-bottom-[100px] after:size-[400px] after:rounded-full after:bg-[radial-gradient(circle,rgba(201,168,76,0.1),transparent_70%)] md:px-16 md:py-[72px]">
          <h2 className="relative mb-4 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-copy md:text-[clamp(30px,4vw,48px)]">
            Enquanto você lê isso,
            <br />
            um paciente escolheu o concorrente.
          </h2>
          <p className="relative mb-10 text-sm text-muted md:text-[17px]">
            Cada dia sem site é um dia perdendo paciente para quem já aparece no Google.
            <br />A gente resolve isso em 15 dias.
          </p>
          <div className="relative flex flex-col justify-center gap-3 md:flex-row md:flex-wrap">
            <WhatsAppButton href={whatsappLinks.final}>Falar com a Venlare agora</WhatsAppButton>
            <GhostLink href="#planos">Ver planos ↑</GhostLink>
          </div>
          <div className="relative mt-5 text-[13px] text-subtle">
            Respondemos em até 1 hora útil · Sem compromisso
          </div>
        </div>
      </Container>
    </section>
  );
}
