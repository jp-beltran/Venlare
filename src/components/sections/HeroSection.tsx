import { heroStats, whatsappLinks } from "../../data/content";
import { Container } from "../common/Container";
import { GhostLink } from "../common/GhostLink";
import { WhatsAppButton } from "../common/WhatsAppButton";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden py-20 md:py-[100px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(168,85,247,0.25)_1px,transparent_1px)] bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]" />
      <div className="absolute -left-[150px] -top-[100px] size-[600px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.35)_0%,transparent_70%)] blur-[80px]" />
      <div className="absolute -right-[100px] top-[100px] size-[500px] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.2)_0%,transparent_70%)] blur-[80px]" />
      <div className="absolute -bottom-[50px] right-[200px] size-[400px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.15)_0%,transparent_70%)] blur-[80px]" />

      <Container className="flex items-center justify-center">
        <div className="max-w-[780px]">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 py-1.5 pr-4 pl-2">
            <span className="size-1.5 animate-pulse rounded-full bg-brand" />
            <span className="text-[13px] font-medium tracking-[0.03em] text-brand">
              Sites para profissionais da saúde
            </span>
          </div>

          <h1 className="mb-7 text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-copy md:text-[clamp(48px,7vw,80px)]">
            <span className="block">Seu concorrente já</span>{" "}
            <span className="block text-gold">aparece no Google.</span>{" "}
            <span className="block text-brand">Você ainda não.</span>
          </h1>

          <p className="mb-11 max-w-xl text-[15px] leading-[1.8] text-muted md:text-lg md:leading-[1.75]">
            Todo dia pacientes buscam por profissionais de saúde na sua cidade.{" "}
            <strong className="font-medium text-copy">Quem aparece primeiro, fecha primeiro.</strong>{" "}
            Criamos sites que colocam sua clínica no topo do Google em até 15 dias, sem enrolação e sem
            surpresa no preço.
          </p>

          <div className="mb-[60px] flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center">
            <WhatsAppButton href={whatsappLinks.hero}>Quero meu site agora</WhatsAppButton>
            <GhostLink href="#planos">Ver planos e valores ↓</GhostLink>
          </div>

          <div className="flex flex-wrap justify-center gap-5 border-t border-white/6 pt-8 md:justify-start md:gap-8">
            {heroStats.map((stat) => (
              <div className="flex flex-col items-center gap-0.5 md:items-start" key={stat.label}>
                <div className="text-[22px] font-extrabold tracking-[-0.03em] text-copy md:text-[28px]">
                  <span className="text-gold">{stat.value}</span>
                  {stat.suffix}
                </div>
                <div className="text-[13px] text-subtle">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
