import { useState } from 'react';
import { firm } from '@/data/firm';
import { useReveal } from '@/hooks/useReveal';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;

    const lines = [
      `Olá, meu nome é ${form.name}.`,
      `E-mail: ${form.email}`,
      form.subject ? `Assunto: ${form.subject}` : null,
      'Gostaria de agendar uma conversa.',
    ].filter(Boolean);

    const phone = firm.address.whatsapp.replace(/\D/g, '');
    const url = `https://wa.me/55${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setSubmitted(true);
  };

  return (
    <section id="contato" className="relative bg-ink-900 py-32 md:py-48">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-6 md:px-12 ${visible ? 'is-visible' : ''} reveal`}
      >
        <div className="grid gap-16 md:grid-cols-12 md:gap-12">
          {/* Left: invitation */}
          <div className="md:col-span-5">
            <p className="mb-4 text-xs uppercase tracking-ultra-wide text-stone-dark">
              Contato
            </p>
            <div className="mb-10 h-px w-8 bg-bone-400/30" />

            <h2 className="font-serif text-3xl font-light leading-tight text-bone-100 text-balance md:text-4xl">
              Agende uma conversa
              <br />
              <span className="italic text-bone-300">reservada.</span>
            </h2>

            <p className="mt-8 max-w-prose-narrow text-sm font-light leading-relaxed text-stone-light">
              Recebemos novos clientes por indicação ou por solicitação direta.
              O primeiro encontro é presencial, sem compromisso, e trata
              exclusivamente de compreender o contexto antes de qualquer
              proposta de mandato.
            </p>

            {/* Contact details */}
            <div className="mt-12 space-y-6">
              <div>
                <p className="mb-1 text-[11px] uppercase tracking-wider-2 text-stone-dark">
                  Endereço
                </p>
                <p className="text-sm font-light leading-relaxed text-bone-300">
                  {firm.address.line1}
                </p>
                <p className="text-sm font-light leading-relaxed text-bone-300">
                  {firm.address.line2}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-wider-2 text-stone-dark">
                    Telefone
                  </p>
                  <p className="text-sm font-light text-bone-300">
                    {firm.address.phone}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-wider-2 text-stone-dark">
                    WhatsApp
                  </p>
                  <p className="text-sm font-light text-bone-300">
                    {firm.address.whatsapp}
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-[11px] uppercase tracking-wider-2 text-stone-dark">
                    E-mail
                  </p>
                  <p className="text-sm font-light text-bone-300">
                    {firm.address.email}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-1 text-[11px] uppercase tracking-wider-2 text-stone-dark">
                  Atendimento
                </p>
                <p className="text-sm font-light text-bone-300">
                  {firm.address.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="md:col-span-7 md:pl-8 lg:pl-16">
            <div className="border-l border-white/[0.06] pl-8 md:pl-16">
              {submitted ? (
                <div className="flex min-h-[20rem] flex-col justify-center">
                  <div className="mb-6 h-px w-12 bg-bottle-light/40" />
                  <p className="font-serif text-2xl font-light italic leading-relaxed text-bone-200">
                    Recebemos sua solicitação.
                  </p>
                  <p className="mt-6 max-w-prose-narrow text-sm font-light leading-relaxed text-stone-light">
                    Um de nossos sócios entrará em contato em até dois dias
                    úteis para agendar o primeiro encontro. Agradecemos a
                    confiança.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <Field
                    label="Nome"
                    id="name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    placeholder="Seu nome"
                    required
                  />
                  <Field
                    label="E-mail"
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    placeholder="seu@email.com"
                    required
                  />
                  <Field
                    label="Assunto (opcional)"
                    id="subject"
                    value={form.subject}
                    onChange={(v) => setForm({ ...form, subject: v })}
                    placeholder="Breve descrição do contexto"
                    textarea
                  />

                  <button
                    type="submit"
                    className="group flex items-center gap-4 pt-4 text-xs uppercase tracking-wider-2 text-bone-100 transition-colors duration-500 hover:text-bone-200"
                  >
                    Solicitar conversa
                    <span className="h-px w-10 bg-bone-100 transition-all duration-500 group-hover:w-16" />
                  </button>

                  <p className="text-[11px] font-light leading-relaxed text-stone-dark">
                    As informações compartilhadas são tratadas com sigilo
                    profissional. O escritório não envia comunicações de
                    marketing.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
  textarea?: boolean;
};

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  required,
  type = 'text',
  textarea,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-3 block text-[11px] uppercase tracking-wider-2 text-stone-dark"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full resize-none border-b border-white/[0.1] bg-transparent pb-3 font-serif text-lg font-light text-bone-100 placeholder:text-stone-dark focus:border-bone-400/60 focus:outline-none transition-colors duration-500"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className="w-full border-b border-white/[0.1] bg-transparent pb-3 font-serif text-lg font-light text-bone-100 placeholder:text-stone-dark focus:border-bone-400/60 focus:outline-none transition-colors duration-500"
        />
      )}
    </div>
  );
}