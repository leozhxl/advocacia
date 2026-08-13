import { about } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';
import aboutPhoto from '@/assets/about.jpg';

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative bg-ink-900 py-32 md:py-40">
      <div
        ref={ref}
        className={`mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 md:gap-20 md:px-12 ${
          visible ? 'is-visible' : ''
        } reveal`}
      >
        <img
          src={aboutPhoto}
          alt="Sócias do escritório Ferreira & Cabral analisando um caso juntas"
          className="aspect-[4/5] w-full rounded-2xl object-cover shadow-2xl shadow-black/40 md:max-w-md"
        />

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-ultra-wide text-gold">
            O Escritório
          </p>
          <h2 className="font-sans text-3xl font-extrabold text-bone-50 md:text-4xl">
            Sobre nós
          </h2>

          <div className="mt-6 space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-sm font-light leading-relaxed text-stone-light md:text-base">
                {p}
              </p>
            ))}
          </div>

          <p className="mt-7 font-serif text-xl italic text-gold">{about.closing}</p>
        </div>
      </div>
    </section>
  );
}
