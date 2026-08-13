import { useState } from 'react';
import { faqs, firm } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';

export function Faq() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-ink-950 py-32 md:py-40">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        {/* Section header */}
        <div className="text-center">
          <h2 className="font-sans text-3xl font-extrabold text-gold md:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-5 font-light leading-relaxed text-stone-light">
            Caso tenha mais alguma dúvida, entre em contato através do nosso{' '}
            <a
              href={`https://wa.me/55${firm.address.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-light"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>

        {/* Accordion */}
        <div ref={ref} className={`mt-14 space-y-4 ${visible ? 'is-visible' : ''} reveal`}>
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-gradient-to-b from-white/[0.03] to-transparent transition-colors duration-500 ${
                  open ? 'border-gold/40' : 'border-white/[0.08] hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left outline-none focus-visible:ring-1 focus-visible:ring-gold/50"
                >
                  <span
                    className={`font-sans text-base font-semibold transition-colors duration-300 md:text-lg ${
                      open ? 'text-gold' : 'text-bone-50'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                      open ? 'rotate-45 border-gold/50 text-gold' : 'border-white/15 text-bone-100'
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-500 ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm font-light leading-relaxed text-stone-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
