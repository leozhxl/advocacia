import { firm, navItems } from '@/data/firm';
import logo from '@/assets/logo.png';

type FooterProps = {
  onNavigate: (id: string) => void;
};

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <img src={logo} alt={firm.fullMark} className="h-24 w-24 object-contain" />
            <p className="mt-4 text-xs uppercase tracking-wider-2 text-stone-dark">
              {firm.tagline} · Desde {firm.established}
            </p>
            <p className="mt-8 max-w-xs text-xs font-light leading-relaxed text-stone">
              Advocacia boutique para famílias e empresários. Atendimento
              direto dos sócios, mandatos selecionados.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="mb-6 text-[11px] uppercase tracking-wider-2 text-stone-dark">
              Navegação
            </p>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-sm font-light text-stone-light transition-colors duration-500 hover:text-bone-100"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <p className="mb-6 text-[11px] uppercase tracking-wider-2 text-stone-dark">
              Escritório
            </p>
            <address className="space-y-2 text-sm font-light not-italic leading-relaxed text-stone-light">
              <p>{firm.address.line1}</p>
              <p>{firm.address.line2}</p>
              <p className="pt-3">{firm.address.phone}</p>
              <p>WhatsApp: {firm.address.whatsapp}</p>
              <p>{firm.address.email}</p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <p className="text-[11px] font-light text-stone-dark">
            © {new Date().getFullYear()} {firm.fullMark}. Todos os direitos reservados.
          </p>
          <p className="text-[11px] font-light text-stone-dark">
            OAB/SC 000.000 — Registro principal
          </p>
        </div>
      </div>
    </footer>
  );
}