import { firm } from '@/data/firm';
import heroTeam from '@/assets/hero-team.jpg';

type HeroProps = {
  onNavigate: (id: string) => void;
};

export function Hero({ onNavigate }: HeroProps) {
  const years = new Date().getFullYear() - Number(firm.established);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroTeam}
          alt=""
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/75 to-ink-950/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pb-20 text-center md:pb-28">
        <p
          className="mb-3 font-serif text-2xl tracking-wide text-bone-100 animate-fade-in"
          style={{ animationDelay: '0.3s', opacity: 0 }}
        >
          {firm.fullMark}
        </p>

        <h1
          className="font-sans text-3xl font-black uppercase leading-[1.1] tracking-tight text-bone-50 animate-fade-up md:text-5xl"
          style={{ animationDelay: '0.5s', opacity: 0 }}
        >
          Procurando por um
          <br />
          <span className="text-gold">advogado especialista?</span>
        </h1>

        <p
          className="mt-6 text-base font-light text-bone-200 animate-fade-up md:text-lg"
          style={{ animationDelay: '0.8s', opacity: 0 }}
        >
          Conte com nossa experiência de <strong className="font-semibold">mais de {years} anos</strong>.
        </p>

        <div
          className="mt-9 animate-fade-up"
          style={{ animationDelay: '1.1s', opacity: 0 }}
        >
          <button
            onClick={() => onNavigate('contato')}
            className="rounded-full bg-gold px-9 py-4 text-sm font-semibold text-ink-950 transition-colors duration-500 hover:bg-gold-light"
          >
            Consulte um especialista
          </button>
        </div>
      </div>
    </section>
  );
}
