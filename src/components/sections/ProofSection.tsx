import type { ReactNode } from "react";
import { Container } from "../common/Container";

export function ProofSection() {
  return (
    <div className="relative z-10 py-12 md:pb-14">
      <Container>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-brand/18 bg-panel/85 p-5 backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-brand/35">
            <ProofHeader icon="📈" title="Visitas orgânicas" subtitle="Últimos 30 dias" />
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[13px] text-muted">Clínica Vínculo</span>
              <span className="text-sm font-bold text-green-400">+340%</span>
            </div>
            <div className="h-1 rounded bg-white/6">
              <div className="h-1 w-[85%] rounded bg-linear-to-r from-brand-deep to-brand" />
            </div>
          </div>

          <div className="rounded-2xl border border-brand/18 bg-panel/85 p-5 backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-brand/35">
            <ProofHeader icon="✅" title="Site entregue" subtitle="Odontologia · Uberlândia" />
            <div className="flex flex-wrap gap-1.5">
              <Tag className="border-green-400/20 bg-green-400/10 text-green-400">SEO local</Tag>
              <Tag className="border-brand/20 bg-brand/10 text-brand">WhatsApp</Tag>
              <Tag className="border-gold/20 bg-gold/10 text-gold">Responsivo</Tag>
            </div>
          </div>

          <div className="rounded-2xl border border-gold/30 bg-panel/85 p-5 backdrop-blur-xl">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-gold">🔥 Lançamento</div>
            <div className="mb-1 text-[15px] font-bold text-copy">Apenas 3 vagas</div>
            <div className="text-[13px] leading-normal text-muted">
              com condição especial de inauguração. Só 2 restam.
            </div>
          </div>

          <div className="rounded-2xl border border-green-400/20 bg-panel/85 p-5 backdrop-blur-xl">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-green-400">
              ⚡ Entrega rápida
            </div>
            <div className="mb-1 text-[28px] font-extrabold leading-none tracking-[-0.04em] text-copy">
              15 dias
            </div>
            <div className="text-[13px] text-muted">do briefing ao site no ar</div>
          </div>
        </div>
      </Container>
    </div>
  );
}

interface ProofHeaderProps {
  icon: string;
  title: string;
  subtitle: string;
}

function ProofHeader({ icon, title, subtitle }: ProofHeaderProps) {
  return (
    <div className="mb-3 flex items-center gap-2.5">
      <div className="flex size-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand/15 text-lg">
        {icon}
      </div>
      <div>
        <div className="text-[13px] font-semibold text-copy">{title}</div>
        <div className="text-xs text-muted">{subtitle}</div>
      </div>
    </div>
  );
}

interface TagProps {
  children: ReactNode;
  className: string;
}

function Tag({ children, className }: TagProps) {
  return (
    <span className={`rounded-full border px-2.5 py-1 text-[11px] ${className}`}>{children}</span>
  );
}
