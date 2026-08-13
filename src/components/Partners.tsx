import { partners } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';

export function Partners() {
  return (
    <section id="socios" className="relative bg-ink-950 py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-16 text-center md:mb-20">
          <p className="mb-3 text-xs font-semibold uppercase tracking-ultra-wide text-gold">
            Sócios
          </p>
          <h2 className="mx-auto max-w-2xl font-sans text-3xl font-extrabold leading-tight text-bone-50 text-balance md:text-4xl">
            Cada cliente é acompanhado <span className="text-gold">pessoalmente</span> por um sócio.
          </h2>
        </div>

        {/* Partners list */}
        <div className="mx-auto grid max-w-3xl gap-8 sm:grid-cols-2">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnerCard({ partner }: { partner: (typeof partners)[number] }) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`overflow-hidden rounded-2xl border border-gold/30 bg-ink-900 transition-transform duration-700 hover:-translate-y-1 ${
        visible ? 'is-visible' : ''
      } reveal`}
    >
      {/* Photo with overlaid badge + name */}
      <div className="relative aspect-[3/4]">
        {partner.photo ? (
          <img
            src={partner.photo}
            alt={partner.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-ink-800">
            <span className="text-[11px] uppercase tracking-wider-2 text-stone-dark">
              Foto pendente
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="inline-block rounded-full bg-bone-100/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider-2 text-gold backdrop-blur-sm">
            {partner.role}
          </span>
          <h3 className="mt-3 font-serif text-xl font-medium text-bone-50 md:text-2xl">
            {partner.name}
          </h3>
          <p className="mt-1 text-xs font-light text-stone-light">
            {partner.subtitle}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <p className="text-sm font-light leading-relaxed text-stone-light">
          {partner.biography}
        </p>
      </div>
    </div>
  );
}
