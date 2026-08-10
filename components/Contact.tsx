import React, { useState } from 'react';
import { Instagram, Mail, MessageCircle, ArrowRight, Send, Search, FileCheck2, ChevronDown, Clock3 } from 'lucide-react';

// Número em formato internacional sem espaços/símbolos, exigido pelo wa.me
const WHATSAPP_NUMBER = '258878376605';
// Verde oficial do WhatsApp — mantido como exceção de cor de marca reconhecível,
// igual ao rosa do Instagram já usado abaixo. Não é uma cor "inventada" para o
// nosso próprio sistema, é a identidade de um canal de terceiros.
const WHATSAPP_GREEN = '#25D366';

const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const STEPS = [
  {
    icon: Send,
    title: 'Escreve-nos pelo canal que preferir',
    desc: 'WhatsApp, email ou Instagram — sem formulário a preencher, só uma mensagem direta.',
  },
  {
    icon: Search,
    title: 'Analisamos o pedido',
    desc: 'Um consultor lê o seu caso e prepara as perguntas certas para a primeira conversa.',
  },
  {
    icon: FileCheck2,
    title: 'Recebe uma proposta clara',
    desc: 'Escopo, prazo e investimento definidos antes de qualquer compromisso — sem letras pequenas.',
  },
];

const FAQS = [
  {
    q: 'Trabalham com negócios pequenos ou só com grandes empresas?',
    a: 'Trabalhamos com negócios de qualquer dimensão. O escopo e o investimento são sempre adaptados à realidade de cada cliente.',
  },
  {
    q: 'Quanto tempo demora um projeto?',
    a: 'Varia consoante o serviço. Definimos um prazo concreto logo na fase de diagnóstico, antes de qualquer compromisso.',
  },
  {
    q: 'Preciso de ter tudo definido antes de escrever?',
    a: 'Não. Uma ideia geral já chega — ajudamos a estruturar o resto na primeira conversa.',
  },
];

const Contact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="contacto" className="py-24 relative overflow-hidden" style={{ background: 'var(--color-bg-alt)' }}>
      {/* Glow effects */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(var(--color-primary-rgb), 0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label justify-center mb-4">Vamos Conversar</div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6" style={{ color: 'var(--color-text)' }}>
            Inicie a Sua{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'var(--gradient-text)' }}>
              Evolução Digital
            </span>
          </h2>
          <p className="text-sm md:text-base max-w-2xl mx-auto" style={{ color: 'var(--color-text-secondary)' }}>
            Escreva-nos por qualquer um dos canais abaixo — sem formulários. Respondemos em menos de 24 horas úteis.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-6 items-stretch">
          {/* Left: Contact info */}
          <div className="lg:w-[38%] flex flex-col justify-between space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-text-muted)' }}>
                Escolha o canal
              </p>

              <div className="space-y-4">
                {/* WhatsApp — primeiro e com destaque: é o canal que mais converte neste mercado */}
                <a
                  href={buildWhatsAppLink('Olá! Vim do site da Ocean Group e gostaria de saber mais sobre os vossos serviços.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-5 rounded-2xl group transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  style={{
                    background: 'var(--color-bg-card)',
                    border: `1.5px solid rgba(37,211,102,0.35)`,
                    boxShadow: `0 2px 16px rgba(37,211,102,0.1)`,
                  }}
                >
                  <div
                    className="p-3 rounded-xl transition-transform group-hover:scale-105"
                    style={{ background: 'rgba(37,211,102,0.1)', color: WHATSAPP_GREEN }}
                  >
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                        WhatsApp
                      </h4>

                    </div>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      +258 87 837 6605
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="ml-auto transition-transform group-hover:translate-x-1.5"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                </a>

                {/* Email */}
                <a
                  href="mailto:contacto@oceangroup.co.mz"
                  className="flex items-center gap-5 p-5 rounded-2xl group transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] bg-[var(--color-bg-card)] border-[1.5px] border-[rgba(var(--color-primary-rgb),0.1)] hover:border-[rgba(var(--color-primary-rgb),0.4)]"
                  style={{ boxShadow: '0 2px 12px rgba(var(--color-primary-rgb), 0.05)' }}
                >
                  <div
                    className="p-3 rounded-xl transition-transform group-hover:scale-105"
                    style={{ background: 'rgba(var(--color-primary-rgb), 0.08)', color: 'var(--color-primary)' }}
                  >
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                      Email Direto
                    </h4>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      contacto@oceangroup.co.mz
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="ml-auto transition-transform group-hover:translate-x-1.5"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                </a>

                {/* Instagram — cor de marca mantida por ser um canal de descoberta, não de vendas diretas */}
                <a
                  href="https://www.instagram.com/oceangroup_mz/?utm_source=ig_web_button_share_sheet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 p-5 rounded-2xl group transition-all outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] bg-[var(--color-bg-card)] border-[1.5px] border-[rgba(var(--color-primary-rgb),0.1)] hover:border-[rgba(225,48,108,0.4)]"
                  style={{ boxShadow: '0 2px 12px rgba(var(--color-primary-rgb), 0.05)' }}
                >
                  <div
                    className="p-3 rounded-xl transition-transform group-hover:scale-105"
                    style={{ background: 'rgba(225,48,108,0.08)', color: '#E1306C' }}
                  >
                    <Instagram size={22} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                      Instagram
                    </h4>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                      @oceangroup_mz
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="ml-auto transition-transform group-hover:translate-x-1.5"
                    style={{ color: 'var(--color-text-muted)' }}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Response window — substitui o antigo disclaimer de "simulação" */}
            <div
              className="p-5 rounded-2xl hidden lg:flex items-start gap-3"
              style={{ border: '1.5px dashed rgba(var(--color-primary-rgb), 0.15)', background: 'rgba(var(--color-primary-rgb), 0.03)' }}
            >
              <Clock3 size={16} className="shrink-0 mt-0.5" style={{ color: 'var(--color-primary)' }} />
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                Um consultor comercial responde a qualquer um destes canais em menos de{' '}
                <strong style={{ color: 'var(--color-primary)' }}>24 horas úteis</strong>.
              </p>
            </div>
          </div>

          {/* Divider — apenas separa visualmente, os dois lados não competem entre si */}
          <div className="hidden lg:flex flex-col items-center justify-center w-10 shrink-0">
            <div className="w-px h-full" style={{ background: 'rgba(var(--color-primary-rgb), 0.12)' }} />
          </div>

          {/* Right: O que esperar + FAQ — informativo, não outro formulário */}
          <div className="flex-1">
            <div
              className="p-8 md:p-12 rounded-[2.5rem] h-full relative overflow-hidden"
              style={{
                background: 'var(--color-bg-card)',
                border: '1.5px solid rgba(var(--color-primary-rgb), 0.1)',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              {/* Glow corner */}
              <div
                className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full blur-[80px] pointer-events-none"
                style={{ background: 'rgba(var(--color-primary-rgb), 0.06)', transform: 'translate(30%, -30%)' }}
              />

              <div className="relative z-10 space-y-10">
                {/* O que acontece depois de escrever */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-6" style={{ color: 'var(--color-text)' }}>
                    O que acontece depois de escrever?
                  </h3>
                  <div className="space-y-5">
                    {STEPS.map((step, index) => (
                      <div key={step.title} className="flex gap-4">
                        <div className="flex flex-col items-center shrink-0">
                          <div
                            className="size-10 rounded-xl flex items-center justify-center"
                            style={{ background: 'rgba(var(--color-primary-rgb), 0.08)', color: 'var(--color-primary)' }}
                          >
                            <step.icon size={18} />
                          </div>
                          {index < STEPS.length - 1 && (
                            <div className="w-px flex-1 mt-1.5" style={{ background: 'rgba(var(--color-primary-rgb), 0.14)', minHeight: '1.25rem' }} />
                          )}
                        </div>
                        <div className="pb-1">
                          <h4 className="text-sm font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                            {step.title}
                          </h4>
                          <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* FAQ curta */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;