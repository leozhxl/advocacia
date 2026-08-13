import { processSteps } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';

type ProcessProps = {
  onNavigate: (id: string) => void;
};

const icons: Record<string, JSX.Element> = {
  '1': (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m20 20-4.35-4.35" strokeLinecap="round" />
    </>
  ),
  '2': (
    <>
      <path d="M6 3h9l3 3v15H6Z" strokeLinejoin="round" />
      <path d="M15 3v3h3" strokeLinejoin="round" />
      <circle cx="11" cy="14" r="2.5" />
      <path d="m14 17 2 2" strokeLinecap="round" />
    </>
  ),
  '3': (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  '4': (
    <>
      <path d="M12 3v18" strokeLinecap="round" />
      <path d="M7 21h10" strokeLinecap="round" />
      <path d="M12 6 5 8m0 0-2.5 5A3.5 3.5 0 0 0 5 15a3.5 3.5 0 0 0 2.5-2L5 8Z" strokeLinejoin="round" />
      <path d="M12 6l7 2m0 0 2.5 5A3.5 3.5 0 0 1 19 15a3.5 3.5 0 0 1-2.5-2L19 8Z" strokeLinejoin="round" />
    </>
  ),
  '5': (
    <>
      <path d="m4 12 5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  '6': (
    <>
      <path d="M4 13a8 8 0 0 1 16 0" strokeLinecap="round" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M17 19v1a2 2 0 0 1-2 2h-3" strokeLinecap="round" />
    </>
  ),
};

function StepIcon({ number }: { number: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {icons[number]}
    </svg>
  );
}

export function Process({ onNavigate }: ProcessProps) {
  return (
    <section className="relative bg-ink-900 py-32 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-sans text-3xl font-extrabold text-bone-50 md:text-4xl">
            Como funciona o <span className="text-gold">nosso serviço</span>?
          </h2>
          <p className="mt-5 font-light leading-relaxed text-stone-light">
            Todos os nossos casos passam por uma análise criteriosa. Assim, garantimos a
            máxima atenção e a melhor instrução, com o intuito de zelar pelos interesses
            de nossos clientes.
          </p>
        </div>

        {/* Steps grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => onNavigate('contato')}
            className="bg-gold px-10 py-4 text-sm font-bold text-ink-950 transition-colors duration-500 hover:bg-gold-light"
          >
            Consulte um especialista
          </button>
        </div>
      </div>
    </section>
  );
}

function StepCard({ step }: { step: (typeof processSteps)[number] }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.06] bg-ink-800 p-6 shadow-xl shadow-black/20 transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 sm:p-8 ${
        visible ? 'is-visible' : ''
      } reveal`}
    >
      {/* Ghost number watermark */}
      <span
        className="pointer-events-none absolute -right-2 -top-6 font-sans text-6xl font-black text-white/[0.04] transition-colors duration-500 group-hover:text-gold/[0.08] sm:text-8xl"
        aria-hidden="true"
      >
        0{step.number}
      </span>

      <div className="relative flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-dark text-ink-950">
          <StepIcon number={step.number} />
        </span>

        <div className="flex items-center gap-3">
          <span className="rounded-full border border-gold/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider-2 text-gold">
            Etapa {step.number}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-bone-100 transition-colors duration-500 group-hover:border-gold/50 group-hover:text-gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-3.5 w-3.5">
              <path d="M5 12h14m0 0-6-6m6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>

      <h3 className="relative mt-7 font-sans text-lg font-bold text-bone-50">{step.title}</h3>
      <p className="relative mt-3 text-sm font-light leading-relaxed text-stone-light">
        {step.description}
      </p>
    </div>
  );
}
