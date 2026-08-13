import { firm } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';
import scalesImg from '@/assets/why-choose.jpg';

type WhyChooseUsProps = {
  onNavigate: (id: string) => void;
};

export function WhyChooseUs({ onNavigate }: WhyChooseUsProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden py-24 md:py-0">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={scalesImg}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/50" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#080808_0%,transparent_18%,transparent_85%,#080808_100%)]" />
      </div>

      <div
        ref={ref}
        className={`relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 ${visible ? 'is-visible' : ''} reveal`}
      >
        <div className="max-w-2xl border-l-2 border-gold/50 py-2 pl-6 backdrop-blur-[2px] md:pl-8">
          <h2
            className="font-sans text-4xl font-extrabold leading-tight text-bone-50 md:text-5xl"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.6)' }}
          >
            Por que escolher o <span className="text-gold">{firm.fullMark}</span>?
          </h2>

          <p
            className="mt-7 text-lg font-light leading-relaxed text-bone-200 md:text-xl"
            style={{ textShadow: '0 1px 16px rgba(0,0,0,0.7)' }}
          >
            Somos uma equipe experiente e dedicada, pronta para defender seus interesses
            com atenção e comprometimento. Atuamos com um número deliberadamente restrito
            de mandatos, garantindo o acompanhamento direto de um sócio.
          </p>

          <button
            onClick={() => onNavigate('contato')}
            className="mt-9 bg-gold px-10 py-5 text-base font-bold text-ink-950 shadow-lg shadow-black/40 transition-all duration-500 hover:-translate-y-0.5 hover:bg-gold-light hover:shadow-gold/20"
          >
            Consulte um especialista
          </button>
        </div>
      </div>
    </section>
  );
}
