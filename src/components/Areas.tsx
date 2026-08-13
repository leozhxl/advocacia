import { useRef, useState } from 'react';
import { areas } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';

const icons: Record<string, JSX.Element> = {
  previdenciario: (
    <path d="M12 3 4 6v5c0 4.5 3.2 8.2 8 10 4.8-1.8 8-5.5 8-10V6l-8-3Z" strokeLinejoin="round" />
  ),
  civel: (
    <>
      <path d="M12 3v18" strokeLinecap="round" />
      <path d="M7 21h10" strokeLinecap="round" />
      <path d="M12 6 5 8m0 0-2.5 5A3.5 3.5 0 0 0 5 15a3.5 3.5 0 0 0 2.5-2L5 8Z" strokeLinejoin="round" />
      <path d="M12 6l7 2m0 0 2.5 5A3.5 3.5 0 0 1 19 15a3.5 3.5 0 0 1-2.5-2L19 8Z" strokeLinejoin="round" />
      <path d="M9 3h6" strokeLinecap="round" />
    </>
  ),
  familia: (
    <>
      <circle cx="9" cy="7" r="2.5" />
      <circle cx="16" cy="8.5" r="2" />
      <path d="M3.5 20v-1.5A4.5 4.5 0 0 1 8 14h2a4.5 4.5 0 0 1 4.5 4.5V20" strokeLinecap="round" />
      <path d="M14.5 14.3A3.8 3.8 0 0 1 18 13a3.8 3.8 0 0 1 3.5 5.2" strokeLinecap="round" />
    </>
  ),
  sucessoes: (
    <>
      <path d="M6 3h9l3 3v15H6Z" strokeLinejoin="round" />
      <path d="M15 3v3h3" strokeLinejoin="round" />
      <path d="M9 12h6M9 15h6M9 9h2" strokeLinecap="round" />
    </>
  ),
  'isencao-ir': (
    <>
      <circle cx="8" cy="8" r="3" />
      <circle cx="16" cy="16" r="3" />
      <path d="M17 6 6 18" strokeLinecap="round" />
    </>
  ),
};

function AreaIcon({ id }: { id: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className="h-9 w-9"
      aria-hidden="true"
    >
      {icons[id]}
    </svg>
  );
}

export function Areas() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function scrollToIndex(i: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
    setIndex(i);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let min = Infinity;
    children.forEach((child, i) => {
      const dist = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < min) {
        min = dist;
        closest = i;
      }
    });
    setIndex(closest);
  }

  return (
    <section id="areas" className="relative bg-ink-950 py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section header */}
        <div className="mb-4 text-center">
          <h2 className="font-sans text-3xl font-extrabold text-gold md:text-4xl">
            Áreas em que atuamos
          </h2>
          <p className="mt-4 font-light text-bone-300">Conte com especialistas experientes</p>
        </div>

        {/* Carousel */}
        <div ref={ref} className={`relative mt-16 ${visible ? 'is-visible' : ''} reveal`}>
          <button
            type="button"
            onClick={() => scrollToIndex(Math.max(index - 1, 0))}
            disabled={index === 0}
            aria-label="Área anterior"
            className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-bone-100 transition-opacity duration-300 hover:bg-white/5 disabled:opacity-0 md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
              <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {areas.map((area) => (
              <div
                key={area.id}
                className="w-[85%] flex-shrink-0 snap-start sm:w-[46%] lg:w-[23%]"
              >
                <div className="group relative h-full border border-white/10 bg-ink-800 p-8 pb-10">
                  <span className="text-gold">
                    <AreaIcon id={area.id} />
                  </span>
                  <h3 className="mt-6 font-serif text-xl font-medium text-gold">{area.title}</h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-stone-light">
                    {area.description}
                  </p>
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-gold" />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToIndex(Math.min(index + 1, areas.length - 1))}
            disabled={index === areas.length - 1}
            aria-label="Próxima área"
            className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-white/20 text-bone-100 transition-opacity duration-300 hover:bg-white/5 disabled:opacity-0 md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
              <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {areas.map((area, i) => (
            <button
              key={area.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Ir para ${area.title}`}
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                i === index ? 'bg-gold' : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 flex justify-center">
          <a
            href="#contato"
            className="bg-gold px-10 py-4 text-sm font-bold text-ink-950 transition-colors duration-500 hover:bg-gold-light"
          >
            Consulte um especialista
          </a>
        </div>
      </div>
    </section>
  );
}
