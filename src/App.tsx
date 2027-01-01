/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Briefcase,
  Check,
  Clock,
  Copy,
  FileSpreadsheet,
  FolderKanban,
  GraduationCap,
  Handshake,
  IdCard,
  Laptop,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  PackageCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import {BadgeIntro} from './components/BadgeIntro';
import {Header} from './components/Header';
import {PortraitFrame} from './components/PortraitFrame';
import {SectionReveal} from './components/SectionReveal';
import {PROFILE} from './data/profile';

const SKILL_ICON_MAP: Record<string, typeof Zap> = {
  Proatividade: Zap,
  Organização: FolderKanban,
  Pontualidade: Clock,
  Comunicação: MessageSquare,
  Comprometimento: Handshake,
  'Controle de estoque': PackageCheck,
  'Rotinas administrativas': FileSpreadsheet,
  'Informática básica': Laptop,
};

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const photoUrl = PROFILE.photoUrl;

  const scrollRafRef = useRef<number | null>(null);

  const cancelAutoScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  useEffect(() => {
    window.addEventListener('wheel', cancelAutoScroll, {passive: true});
    window.addEventListener('touchstart', cancelAutoScroll, {passive: true});
    window.addEventListener('keydown', cancelAutoScroll);
    return () => {
      cancelAutoScroll();
      window.removeEventListener('wheel', cancelAutoScroll);
      window.removeEventListener('touchstart', cancelAutoScroll);
      window.removeEventListener('keydown', cancelAutoScroll);
    };
  }, [cancelAutoScroll]);

  const smoothGlideToElement = useCallback(
    (selector: string, durationMs = 1550) => {
      cancelAutoScroll();
      const target = document.querySelector<HTMLElement>(selector);
      if (!target) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const headerOffset = 76;
      const destinationY = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset,
      );

      if (prefersReduced) {
        window.scrollTo({top: destinationY, behavior: 'auto'});
        return;
      }

      const startY = window.scrollY;
      const distance = destinationY - startY;
      if (Math.abs(distance) < 4) return;

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = easeInOutCubic(progress);
        window.scrollTo({top: startY + distance * eased, behavior: 'auto'});
        if (progress < 1) {
          scrollRafRef.current = requestAnimationFrame(step);
        } else {
          scrollRafRef.current = null;
        }
      };

      scrollRafRef.current = requestAnimationFrame(step);
    },
    [cancelAutoScroll],
  );

  const handleIntroFinish = useCallback(
    (shouldAutoScroll: boolean) => {
      setIntroOpen(false);
      if (shouldAutoScroll) {
        window.setTimeout(() => {
          smoothGlideToElement('#habilidades', 1900);
        }, 420);
      }
    },
    [smoothGlideToElement],
  );

  const handleReplayIntro = useCallback(() => {
    cancelAutoScroll();
    window.scrollTo({top: 0, behavior: 'auto'});
    setIntroOpen(true);
  }, [cancelAutoScroll]);

  const handleNavigate = useCallback(
    (href: string) => {
      smoothGlideToElement(href, 720);
    },
    [smoothGlideToElement],
  );

  const handleCopy = useCallback(async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted environments; link actions remain fully usable.
    }
  }, []);

  return (
    <div className="bg-liquid-canvas min-h-screen text-ink">
      {/* iOS 26 Liquid Glass Falling Badge Entrance */}
      <BadgeIntro
        isOpen={introOpen}
        photoUrl={photoUrl}
        onFinish={handleIntroFinish}
      />

      {/* Sticky 3-Zone Liquid Glass Navigation */}
      <Header onNavigate={handleNavigate} />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* SEÇÃO 1 — APRESENTAÇÃO */}
        <section
          id="apresentacao"
          aria-labelledby="hero-title"
          className="grid items-stretch gap-10 pt-10 pb-20 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-28"
        >
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-wine/85">
              <span>{PROFILE.city}</span>
              <span aria-hidden="true" className="text-rose-accent">
                ·
              </span>
              <span>Portfólio Profissional</span>
            </p>

            <h1
              id="hero-title"
              className="font-display mt-4 text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.03] font-semibold tracking-tight text-ink [text-wrap:balance]"
            >
              {PROFILE.fullName}
            </h1>

            <p className="mt-4 text-base font-medium text-wine sm:text-lg">
              {PROFILE.subtitle}
            </p>

            <p className="mt-6 max-w-xl text-[15px] leading-[1.72] text-ink-muted sm:text-base">
              {PROFILE.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleNavigate('#experiencia')}
                className="liquid-glass-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Conheça minha trajetória</span>
                <ArrowDown className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('#contato')}
                className="liquid-glass-secondary-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-wine-deep transition-all duration-200 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Entre em contato</span>
              </button>
            </div>

            <div className="mt-8 border-t border-wine/10 pt-5">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-wine whitespace-nowrap cursor-pointer"
              >
                <IdCard className="h-3.5 w-3.5 text-wine/80" strokeWidth={1.75} />
                <span>Rever crachá de apresentação</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="liquid-glass h-full rounded-[32px] p-2.5 sm:p-3">
              <PortraitFrame
                photoUrl={photoUrl}
                variant="hero"
                className="aspect-[4/4.4] w-full lg:h-full lg:min-h-[430px] lg:aspect-auto"
              />
            </div>
          </div>
        </section>

        {/* Subtle editorial hairline divider */}
        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 2 — SOBRE MIM */}
        <section id="sobre" aria-labelledby="sobre-title" className="py-20 lg:py-24">
          <SectionReveal>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-wine/85">01 · Perfil</p>
                <h2
                  id="sobre-title"
                  className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-tight text-ink [text-wrap:balance]"
                >
                  Sobre mim
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
                  Postura serena, atenção aos processos e disposição constante para aprender e colaborar.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-4 text-[15px] leading-[1.78] text-ink-muted sm:text-base">
                  {PROFILE.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-wine/10 pt-8 sm:grid-cols-2">
                  {PROFILE.pillars.map((pillar) => (
                    <div key={pillar.title}>
                      <dt className="font-display text-2xl font-semibold text-ink">
                        {pillar.title}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {pillar.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </SectionReveal>
        </section>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 3 — EXPERIÊNCIA */}
        <section id="experiencia" aria-labelledby="experiencia-title" className="py-20 lg:py-24">
          <SectionReveal>
            <div className="mb-12 max-w-xl">
              <p className="text-xs font-medium text-wine/85">02 · Trajetória</p>
              <h2
                id="experiencia-title"
                className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-tight text-ink"
              >
                Experiência profissional
              </h2>
            </div>

            <div className="relative pl-8 sm:pl-10">
              {/* Thin vertical timeline rail */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-wine/45 via-rose-accent/60 to-wine/10 sm:left-[13px]"
              />

              {PROFILE.experience.map((exp) => (
                <article key={exp.company} className="relative">
                  {/* Hollow timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-wine/40 bg-ivory shadow-sm sm:-left-10 sm:h-7 sm:w-7"
                  >
                    <Briefcase className="h-3 w-3 text-wine sm:h-3.5 sm:w-3.5" strokeWidth={1.75} />
                  </div>

                  <div className="liquid-glass rounded-[28px] p-6 sm:p-9">
                    <div className="flex flex-col gap-2 border-b border-wine/10 pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">
                          {exp.company}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-wine">
                          Função: {exp.role}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-ink-muted tabular-nums">
                        {exp.period}
                      </p>
                    </div>

                    <div className="mt-6">
                      <h4 className="text-xs font-semibold text-ink-subtle">
                        Principais atividades
                      </h4>
                      <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {exp.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 h-4 w-4 shrink-0 text-wine/80"
                              strokeWidth={1.9}
                            />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </SectionReveal>
        </section>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 4 — FORMAÇÃO ACADÊMICA */}
        <section id="formacao" aria-labelledby="formacao-title" className="py-20 lg:py-24">
          <SectionReveal>
            <div className="mb-12 max-w-xl">
              <p className="text-xs font-medium text-wine/85">03 · Estudos</p>
              <h2
                id="formacao-title"
                className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-tight text-ink"
              >
                Formação acadêmica
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {PROFILE.education.map((edu, index) => (
                <SectionReveal key={edu.course} delay={index * 0.06} className="h-full">
                  <article className="liquid-glass flex h-full flex-col justify-between rounded-[28px] p-7 sm:p-8">
                    <div>
                      <div className="mb-5 flex items-center justify-between text-xs font-medium text-ink-muted">
                        <span className="inline-flex items-center gap-2 text-wine">
                          <GraduationCap className="h-4 w-4" strokeWidth={1.65} />
                          <span>{index === 0 ? 'Graduação prevista' : 'Educação básica'}</span>
                        </span>
                        <span className="tabular-nums">{edu.timeline}</span>
                      </div>

                      <h3 className="font-display text-3xl font-semibold tracking-tight text-ink">
                        {edu.course}
                      </h3>
                      <p className="mt-2 text-sm text-ink-muted">{edu.institution}</p>
                    </div>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </SectionReveal>
        </section>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 5 — CURSOS */}
        <section id="cursos" aria-labelledby="cursos-title" className="py-20 lg:py-24">
          <SectionReveal>
            <div className="mb-12 max-w-xl">
              <p className="text-xs font-medium text-wine/85">04 · Aperfeiçoamento</p>
              <h2
                id="cursos-title"
                className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-tight text-ink"
              >
                Cursos
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {PROFILE.courses.map((course, index) => {
                const Icon = index === 0 ? Laptop : Sparkles;
                return (
                  <SectionReveal key={course.title} delay={index * 0.06} className="h-full">
                    <article className="liquid-glass-tile flex h-full items-start gap-5 rounded-[26px] p-6 sm:p-8 transition-transform duration-200 hover:-translate-y-0.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/85 bg-white/70 text-wine shadow-sm">
                        <Icon className="h-5 w-5" strokeWidth={1.65} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-[28px]">
                          {course.title}
                        </h3>
                        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-muted tabular-nums">
                          {course.institution && (
                            <>
                              <span>{course.institution}</span>
                              <span aria-hidden="true" className="text-rose-accent">
                                ·
                              </span>
                            </>
                          )}
                          <span>{course.year}</span>
                        </p>
                      </div>
                    </article>
                  </SectionReveal>
                );
              })}
            </div>
          </SectionReveal>
        </section>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 6 — HABILIDADES */}
        <section id="habilidades" aria-labelledby="habilidades-title" className="py-20 lg:py-24">
          <SectionReveal>
            <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-wine/85">05 · Competências</p>
                <h2
                  id="habilidades-title"
                  className="font-display mt-2.5 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.08] font-semibold tracking-tight text-ink"
                >
                  Habilidades
                </h2>
              </div>
              <p className="max-w-xs text-sm text-ink-muted">
                Características e conhecimentos aplicados na rotina administrativa e no trabalho em equipe.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROFILE.skills.map((skill, index) => {
                const Icon = SKILL_ICON_MAP[skill] ?? Check;
                return (
                  <SectionReveal key={skill} delay={index * 0.035}>
                    <div className="liquid-glass-tile flex items-center gap-3.5 rounded-[22px] px-5 py-4.5 transition-transform duration-200 hover:-translate-y-0.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/65 text-wine">
                        <Icon className="h-4 w-4" strokeWidth={1.7} />
                      </div>
                      <span className="text-sm font-medium text-ink">{skill}</span>
                    </div>
                  </SectionReveal>
                );
              })}
            </div>
          </SectionReveal>
        </section>

        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-wine/14 to-transparent" />

        {/* SEÇÃO 7 — CONTATO */}
        <section id="contato" aria-labelledby="contato-title" className="py-20 lg:py-28">
          <SectionReveal>
            <div className="liquid-glass rounded-[32px] p-7 sm:p-10 lg:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-wine/85">06 · Vamos conversar</p>
                  <h2
                    id="contato-title"
                    className="font-display mt-2.5 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.06] font-semibold tracking-tight text-ink [text-wrap:balance]"
                  >
                    Entre em contato
                  </h2>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">
                    Estou à disposição para oportunidades administrativas e conversas profissionais em Registro – SP e região.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={PROFILE.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                      <span>Chamar no WhatsApp</span>
                    </a>

                    <a
                      href={PROFILE.contact.emailHref}
                      className="liquid-glass-secondary-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-wine-deep transition-all duration-200 hover:bg-white whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                      <span>Enviar e-mail</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <dl className="divide-y divide-wine/10 border-t border-wine/10 lg:border-t-0">
                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3.5">
                        <MapPin className="h-4 w-4 shrink-0 text-wine" strokeWidth={1.75} />
                        <div>
                          <dt className="text-xs text-ink-subtle">Cidade</dt>
                          <dd className="text-sm font-medium text-ink">{PROFILE.contact.city}</dd>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <MessageCircle className="h-4 w-4 shrink-0 text-wine" strokeWidth={1.75} />
                        <div className="min-w-0">
                          <dt className="text-xs text-ink-subtle">WhatsApp</dt>
                          <dd className="text-sm font-medium text-ink tabular-nums">
                            <a
                              href={PROFILE.contact.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-wine transition-colors"
                            >
                              {PROFILE.contact.whatsappDisplay}
                            </a>
                          </dd>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.contact.whatsappDisplay, 'phone')}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-wine/8 hover:text-wine whitespace-nowrap shrink-0 cursor-pointer"
                        aria-label="Copiar número de WhatsApp"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-wine" strokeWidth={2} />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Mail className="h-4 w-4 shrink-0 text-wine" strokeWidth={1.75} />
                        <div className="min-w-0">
                          <dt className="text-xs text-ink-subtle">E-mail</dt>
                          <dd className="truncate text-sm font-medium text-ink">
                            <a
                              href={PROFILE.contact.emailHref}
                              className="hover:text-wine transition-colors"
                            >
                              {PROFILE.contact.email}
                            </a>
                          </dd>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-wine/8 hover:text-wine whitespace-nowrap shrink-0 cursor-pointer"
                        aria-label="Copiar endereço de e-mail"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-wine" strokeWidth={2} />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="border-t border-wine/10 bg-beige/45">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-ink">
              {PROFILE.fullName}
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted tabular-nums">
              <span>{PROFILE.contact.city}</span>
              <span aria-hidden="true" className="text-rose-accent">
                ·
              </span>
              <a
                href={PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-wine"
              >
                {PROFILE.contact.whatsappDisplay}
              </a>
              <span aria-hidden="true" className="text-rose-accent">
                ·
              </span>
              <a
                href={PROFILE.contact.emailHref}
                className="transition-colors hover:text-wine"
              >
                {PROFILE.contact.email}
              </a>
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-ink-muted">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="transition-colors hover:text-wine whitespace-nowrap cursor-pointer"
            >
              Rever crachá
            </button>
            <span aria-hidden="true" className="text-rose-accent">
              ·
            </span>
            <button
              type="button"
              onClick={() => handleNavigate('#apresentacao')}
              className="inline-flex items-center gap-1 transition-colors hover:text-wine whitespace-nowrap cursor-pointer"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
