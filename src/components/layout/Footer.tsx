import { whatsappBaseUrl } from "../../data/content";
import { Container } from "../common/Container";
import { Logo } from "../common/Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-9">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Logo compact />
            <div className="text-[13px] text-subtle">
              © 2025 Venlare · Desenvolvimento web para clínicas e consultórios
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <a className="text-[13px] text-subtle no-underline transition-colors hover:text-brand" href="#servicos">
              Serviços
            </a>
            <a className="text-[13px] text-subtle no-underline transition-colors hover:text-brand" href="#processo">
              Como funciona
            </a>
            <a className="text-[13px] text-subtle no-underline transition-colors hover:text-brand" href="#planos">
              Planos
            </a>
            <a
              className="text-[13px] text-subtle no-underline transition-colors hover:text-brand"
              href={whatsappBaseUrl}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
