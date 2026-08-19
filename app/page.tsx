'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Space_Grotesk, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import {
  Pill,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Users,
  Lock,
  Globe,
  Send,
  CheckCircle2,
  ArrowDown,
  Clock,
  FileCheck,
  Radar,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Tipografia                                                         */
/*  Display: Space Grotesk — geométrica, técnica, com carácter próprio  */
/*  Corpo: IBM Plex Sans — extremamente legível, tom clínico/técnico    */
/*  Utilitária: IBM Plex Mono — códigos, badges, dados, "// eyebrows"   */
/* ------------------------------------------------------------------ */
const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});
const body = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

/* ------------------------------------------------------------------ */
/*  Paleta (tokens de referência)                                      */
/*  --ink:        #0B2545  navy institucional (texto forte / header)   */
/*  --ink-soft:   #4A5B72  texto secundário                            */
/*  --blue:       #2E7DD1  azul cirúrgico (ações primárias)            */
/*  --blue-tint:  #EAF3FC  fundo azul muito claro                      */
/*  --green:      #1B9C6B  verde de conformidade                       */
/*  --green-tint: #EAF7F1  fundo verde muito claro                     */
/*  --bg:         #F7F9FB  fundo geral                                 */
/*  --border:     #E3E9F0  bordas subtis                               */
/* ------------------------------------------------------------------ */

export default function Page() {
  const [menuAberto, setMenuAberto] = useState(false);

  const navLinks = [
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Funcionalidades', href: '#funcionalidades' },
    { label: 'Segurança', href: '#seguranca' },
  ];

  return (
    <div
      className={`${display.variable} ${body.variable} ${mono.variable} font-[var(--font-body)] bg-[#F7F9FB] text-[#0B2545] antialiased`}
    >
      <style jsx global>{`
        @keyframes scan-sweep {
          0% {
            transform: translateX(-10%);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translateX(110%);
            opacity: 0;
          }
        }
        @keyframes pulse-dot {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(27, 156, 107, 0.45);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(27, 156, 107, 0);
          }
        }
        .scan-line {
          animation: scan-sweep 5s ease-in-out infinite;
        }
        .pulse-dot {
          animation: pulse-dot 2.2s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .scan-line,
          .pulse-dot {
            animation: none !important;
          }
        }
      `}</style>

      {/* ============================================================ */}
      {/*  HEADER                                                       */}
      {/* ============================================================ */}
      <header className="sticky top-0 z-50 border-b border-[#E3E9F0] bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* Logótipo */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B2545]">
              <Pill className="h-4.5 w-4.5 text-white" strokeWidth={2} />
            </span>
            <span className="font-[var(--font-display)] text-[17px] font-semibold tracking-tight text-[#0B2545]">
              PharmaProcure <span className="text-[#2E7DD1]">AI</span>
            </span>
          </a>

          {/* Nav desktop */}
          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14.5px] font-medium text-[#4A5B72] transition-colors hover:text-[#0B2545]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B2545] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[#123663]"
            >
              Agendar Piloto
            </a>
          </div>

          {/* Botão menu mobile */}
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E3E9F0] text-[#0B2545] md:hidden"
            aria-label="Abrir menu de navegação"
          >
            {menuAberto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Nav mobile */}
        {menuAberto && (
          <div className="border-t border-[#E3E9F0] bg-white px-6 py-5 md:hidden">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuAberto(false)}
                  className="text-[15px] font-medium text-[#4A5B72]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMenuAberto(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B2545] px-5 py-3 text-[14px] font-semibold text-white"
              >
                Agendar Piloto
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden border-b border-[#E3E9F0]">
        {/* fundo em grelha de pontos, a evocar varrimento global de fornecedores */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(#c7d6e8 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden">
          <div className="scan-line absolute top-0 h-full w-24 bg-gradient-to-r from-transparent via-[#2E7DD1]/10 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8E4F2] bg-white px-4 py-1.5 font-[var(--font-mono)] text-[12px] tracking-wide text-[#2E7DD1]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#1B9C6B]" />
              AGENTE DE IA PARA COMPRAS FARMACÊUTICAS
            </span>

            <h1 className="mt-6 font-[var(--font-display)] text-[2.2rem] font-semibold leading-[1.15] tracking-tight text-[#0B2545] sm:text-5xl lg:text-[3.4rem]">
              Automatize a Pesquisa Internacional de Medicamentos de Forma Segura
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[16.5px] leading-relaxed text-[#4A5B72] sm:text-[17.5px]">
              Um Agente de IA autónomo desenhado para distribuidoras farmacêuticas em
              Portugal. Localize stock global, reduza o tempo de resposta a hospitais
              e elimine tarefas manuais de compras.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contacto"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2E7DD1] px-7 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-[#2E7DD1]/20 transition-colors hover:bg-[#1F68B8] sm:w-auto"
              >
                Solicitar Demonstração Gratuita
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#produto"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D8E4F2] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0B2545] transition-colors hover:bg-[#F7F9FB] sm:w-auto"
              >
                Saber Mais
              </a>
            </div>

            {/* Tira de confiança */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-[var(--font-mono)] text-[12px] text-[#7186A0]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#1B9C6B]" /> RGPD COMPLIANT
              </span>
              <span className="flex items-center gap-1.5">
                <FileCheck className="h-3.5 w-3.5 text-[#1B9C6B]" /> FORNECEDORES GMP
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-[#1B9C6B]" /> INFRAESTRUTURA UE
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PRODUTO — PROVA VISUAL                                       */}
      {/* ============================================================ */}
      <section id="produto" className="border-b border-[#E3E9F0] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-[var(--font-mono)] text-[12px] tracking-wide text-[#2E7DD1]">
              // 02 O PAINEL DE CONTROLO
            </span>
            <h2 className="mt-3 font-[var(--font-display)] text-[1.9rem] font-semibold tracking-tight text-[#0B2545] sm:text-4xl">
              Visibilidade total sobre cada pedido de cotação
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#4A5B72]">
              Acompanhe em tempo real o trabalho do Agente de IA: fornecedores
              contactados, estado de cada e-mail e tempo de resposta, tudo num único
              painel.
            </p>
          </div>

          {/* Moldura estilo browser */}
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-[#E3E9F0] bg-white shadow-[0_30px_60px_-15px_rgba(11,37,69,0.18)]">
              {/* barra do browser */}
              <div className="flex items-center gap-2 border-b border-[#E3E9F0] bg-[#F7F9FB] px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E4877C]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EAC367]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#6FBE93]" />
                </div>
                <div className="ml-3 flex-1 rounded-md border border-[#E3E9F0] bg-white px-3 py-1 font-[var(--font-mono)] text-[11.5px] text-[#7186A0]">
                  app.pharmaprocure.ai/painel
                </div>
              </div>

              {/* Screenshot real do software */}
              <Image
                src="/screenshot.png"
                alt="Painel do Software"
                width={1200}
                height={800}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TRÊS PILARES DE CONFIANÇA                                    */}
      {/* ============================================================ */}
      <section id="beneficios" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-[var(--font-mono)] text-[12px] tracking-wide text-[#2E7DD1]">
              // GARANTIAS DE CONFORMIDADE
            </span>
            <h2 className="mt-3 font-[var(--font-display)] text-[1.9rem] font-semibold tracking-tight text-[#0B2545] sm:text-4xl">
              Construído para os padrões mais exigentes do setor farmacêutico
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Pilar 1 */}
            <div className="rounded-2xl border border-[#E3E9F0] bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FC]">
                <Users className="h-5 w-5 text-[#2E7DD1]" />
              </span>
              <h3 className="mt-5 font-[var(--font-display)] text-[17px] font-semibold text-[#0B2545]">
                Human-in-the-Loop
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A5B72]">
                A IA nunca compra sozinha. A sua equipa valida e aprova cada pedido de
                cotação antes do envio.
              </p>
            </div>

            {/* Pilar 2 */}
            <div id="seguranca" className="rounded-2xl border border-[#E3E9F0] bg-white p-7 scroll-mt-24">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7F1]">
                <ShieldCheck className="h-5 w-5 text-[#1B9C6B]" />
              </span>
              <h3 className="mt-5 font-[var(--font-display)] text-[17px] font-semibold text-[#0B2545]">
                Conformidade Regulatória
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A5B72]">
                Filtros inteligentes que validam fornecedores com certificações GMP
                internacionais.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="rounded-2xl border border-[#E3E9F0] bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FC]">
                <Lock className="h-5 w-5 text-[#2E7DD1]" />
              </span>
              <h3 className="mt-5 font-[var(--font-display)] text-[17px] font-semibold text-[#0B2545]">
                Segurança de Dados
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A5B72]">
                Infraestrutura isolada alojada na Europa (AWS), em total conformidade
                com o RGPD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  COMO FUNCIONA                                                */}
      {/* ============================================================ */}
      <section
        id="funcionalidades"
        className="border-y border-[#E3E9F0] bg-[#0B2545] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-[var(--font-mono)] text-[12px] tracking-wide text-[#8FBFEA]">
              // COMO FUNCIONA
            </span>
            <h2 className="mt-3 font-[var(--font-display)] text-[1.9rem] font-semibold tracking-tight text-white sm:text-4xl">
              Da rutura de stock à cotação aprovada, em três passos
            </h2>
          </div>

          <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* linha de ligação — apenas desktop */}
            <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-white/15 md:block" />

            {[
              {
                num: '01',
                icon: Radar,
                titulo: 'Deteção do pedido',
                texto:
                  'O software deteta a rutura de stock ou o pedido enviado por um hospital, e inicia o processo automaticamente.',
              },
              {
                num: '02',
                icon: Send,
                titulo: 'Pesquisa global automática',
                texto:
                  'O Agente de IA varre o mercado internacional e redige os e-mails de pedido de cotação (RFQ) para os fornecedores certificados.',
              },
              {
                num: '03',
                icon: CheckCircle2,
                titulo: 'Aprovação humana',
                texto:
                  'O operador revê as propostas recebidas e aprova o envio final no painel, com um único clique.',
              },
            ].map((passo, i, arr) => (
              <div key={passo.num} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-2xl border border-white/15 bg-[#123663]">
                  <passo.icon className="h-7 w-7 text-[#8FBFEA]" strokeWidth={1.75} />
                  <span className="absolute -top-2.5 -right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1B9C6B] font-[var(--font-mono)] text-[10.5px] font-medium text-white">
                    {passo.num}
                  </span>
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-[16.5px] font-semibold text-white">
                  {passo.titulo}
                </h3>
                <p className="mt-2.5 max-w-xs text-[14px] leading-relaxed text-[#AFC2DA]">
                  {passo.texto}
                </p>

                {i < arr.length - 1 && (
                  <ArrowDown className="mt-6 h-4 w-4 text-white/25 md:hidden" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA FINAL                                                    */}
      {/* ============================================================ */}
      <section id="contacto" className="py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F1] px-3.5 py-1 font-[var(--font-mono)] text-[11.5px] font-medium text-[#1B9C6B]">
            <Clock className="h-3.5 w-3.5" /> PILOTOS DISPONÍVEIS PARA Q1
          </span>
          <h2 className="mt-5 font-[var(--font-display)] text-[1.9rem] font-semibold tracking-tight text-[#0B2545] sm:text-4xl">
            Pronto para modernizar o seu departamento de compras?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#4A5B72]">
            Agende uma demonstração com a nossa equipa e veja o Agente de IA a
            trabalhar com dados reais do seu setor.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:contacto@pharmaprocure.ai"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2E7DD1] px-7 py-3.5 text-[15px] font-semibold text-white shadow-md shadow-[#2E7DD1]/20 transition-colors hover:bg-[#1F68B8] sm:w-auto"
            >
              Agendar Piloto
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FOOTER                                                       */}
      {/* ============================================================ */}
      <footer className="border-t border-[#E3E9F0] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div className="max-w-sm">
              <a href="#" className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B2545]">
                  <Pill className="h-4 w-4 text-white" />
                </span>
                <span className="font-[var(--font-display)] text-[15.5px] font-semibold text-[#0B2545]">
                  PharmaProcure AI
                </span>
              </a>
              <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-[#7186A0]">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B9C6B]" />
                Dados alojados e processados na União Europeia, em total conformidade
                com o RGPD.
              </p>
            </div>

            <div className="flex gap-16">
              <div>
                <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wide text-[#7186A0]">
                  Empresa
                </p>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#4A5B72]">
                  <li>
                    <a href="#beneficios" className="hover:text-[#0B2545]">Benefícios</a>
                  </li>
                  <li>
                    <a href="#funcionalidades" className="hover:text-[#0B2545]">Funcionalidades</a>
                  </li>
                  <li>
                    <a href="#seguranca" className="hover:text-[#0B2545]">Segurança</a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wide text-[#7186A0]">
                  Legal
                </p>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#4A5B72]">
                  <li>
                    <a href="/termos" className="hover:text-[#0B2545]">Termos de Serviço</a>
                  </li>
                  <li>
                    <a href="/privacidade" className="hover:text-[#0B2545]">Política de Privacidade</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E3E9F0] pt-6 sm:flex-row">
            <p className="text-[12.5px] text-[#7186A0]">
              © 2026 PharmaProcure AI. Todos os direitos reservados.
            </p>
            <p className="font-[var(--font-mono)] text-[11px] text-[#AAB8C7]">
              LISBOA · PT
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
