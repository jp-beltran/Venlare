import { whatsappLinks } from "../../data/content";
import { Logo } from "../common/Logo";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-brand/15 bg-night/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between px-7">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          <a className="text-sm text-muted no-underline transition-colors hover:text-copy" href="#servicos">
            Serviços
          </a>
          <a className="text-sm text-muted no-underline transition-colors hover:text-copy" href="#processo">
            Como funciona
          </a>
          <a className="text-sm text-muted no-underline transition-colors hover:text-copy" href="#planos">
            Planos
          </a>
        </div>

        <a
          href={whatsappLinks.general}
          className="rounded-lg bg-linear-to-br from-brand-deep to-brand px-5 py-2.5 text-sm font-semibold text-white no-underline transition duration-200 hover:-translate-y-px hover:opacity-90"
        >
          Falar no WhatsApp
        </a>
      </div>
    </nav>
  );
}
