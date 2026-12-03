"use client";

import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Wrench } from "lucide-react";
import Floating, {
  FloatingElement,
} from "@/components/fancy/image/parallax-floating";
import { BUSINESS, SERVICES } from "@/data/business";

export function ServicesShowcase() {
  return (
    <section
      id="especialidades"
      className="border-b border-border/70 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-handwriting text-base font-medium text-accent">
              Especialidades técnicas
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Climatização e elétrica resolvidas no mesmo padrão de capricho.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Do auxílio para escolher o modelo ideal até a tomada dedicada e a
            manutenção preventiva contra a maresia do litoral.
          </p>
        </div>

        {/* Bloco Estrutural Assinatura (Fancy: parallax-floating sem nested cards nem sobreposição) */}
        <div className="relative mt-12 hidden min-h-[540px] overflow-hidden py-4 lg:block">
          <Floating sensitivity={0.65} easingFactor={0.06} className="z-0">
            <FloatingElement
              depth={0.8}
              className="left-[1%] top-[14%] w-64 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/hero-coastal-ac.jpg"
                  alt="Ambiente residencial com split instalado"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-handwriting text-xs text-accent">
                  01 · Instalação Split
                </p>
                <p className="text-xs font-semibold text-foreground">
                  Credenciado LG, Midea &amp; multimarcas
                </p>
              </div>
            </FloatingElement>

            <FloatingElement
              depth={1.3}
              className="right-[1%] top-[14%] w-64 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/outdoor-condenser-tech.jpg"
                  alt="Condensadora com manômetros em manutenção"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-handwriting text-xs text-accent">
                  02 · Manutenção 24h
                </p>
                <p className="text-xs font-semibold text-foreground">
                  Diagnóstico, pressão &amp; prevenção
                </p>
              </div>
            </FloatingElement>

            <FloatingElement
              depth={1.0}
              className="bottom-[6%] left-[50%] -translate-x-1/2 w-64 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/electrical-precision.jpg"
                  alt="Tomadas alinhadas e multímetro em serviço elétrico"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="font-handwriting text-xs text-accent">
                  03 · Elétrica Dedicada
                </p>
                <p className="text-xs font-semibold text-foreground">
                  Tomadas e circuitos seguros
                </p>
              </div>
            </FloatingElement>
          </Floating>

          <div className="pointer-events-none relative z-10 mx-auto max-w-md px-4 pt-2 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-2xs">
              <Wrench className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {BUSINESS.brandsNote}
            </span>
            <p className="mt-3 font-serif text-2xl leading-snug text-foreground">
              Consultoria, instalação e elétrica sem dor de cabeça
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Movimente o cursor para explorar nossas três frentes técnicas ou
              confira o escopo detalhado abaixo.
            </p>
          </div>
        </div>

        {/* Lista Detalhada dos 3 Serviços Reais */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xs transition-colors hover:border-accent/45"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/60">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-handwriting text-sm font-semibold text-accent">
                      {service.code} · {service.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-border/60 pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <a
                  href={BUSINESS.bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-border bg-secondary/70 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-accent hover:text-accent-foreground hover:border-accent"
                >
                  <span>Solicitar este serviço</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
