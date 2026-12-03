import Image from "next/image";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { TextHighlighter } from "@/components/fancy/text/text-highlighter";
import { HeroGrainBackdrop } from "@/components/shader-wrappers";
import { BUSINESS } from "@/data/business";

export function HeroBento() {
  return (
    <section className="relative overflow-hidden border-b border-border/70 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <HeroGrainBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Narrativa Editorial + CTAs */}
          <div className="lg:col-span-5">
            <p className="font-handwriting text-base font-medium tracking-wide text-accent sm:text-lg">
              São Sebastião · Litoral Norte SP · 24h
            </p>

            <h1 className="mt-3 font-serif text-4xl leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]">
              Climatização e elétrica com{" "}
              <TextHighlighter
                as="span"
                highlightColor="#EAD0C0"
                direction="ltr"
                className="px-1.5 rounded-md"
              >
                acabamento de alto padrão
              </TextHighlighter>{" "}
              no Litoral Norte.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]">
              Mais de 10 anos cuidando de residências e comércios em{" "}
              <strong className="font-semibold text-foreground">
                São Sebastião, Ilhabela, Caraguatatuba e Ubatuba
              </strong>
              . Instalação credenciada multimarcas, manutenção e elétrica com
              preço justo e agenda 24 horas.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={BUSINESS.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Agendar pelo SimplesAgenda</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-border bg-card/90 px-5 py-3.5 text-sm font-semibold text-foreground shadow-2xs transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Ligar {BUSINESS.phoneDisplay}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-5 text-xs font-medium text-muted-foreground">
              {BUSINESS.highlightsTags.map((tag) => (
                <span key={tag.label} className="inline-flex items-center gap-1.5">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>{tag.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Bento Grid Assimétrico (3 Peças) */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-7">
            {/* Peça 1: Fotografia Principal */}
            <div className="relative col-span-12 overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/hero-coastal-ac.jpg"
                  alt="Sala contemporânea no Litoral Norte com ar-condicionado split inverter instalado com acabamento limpo"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary via-primary/80 to-transparent pt-16 p-4 sm:p-5">
                  <div className="flex flex-wrap items-end justify-between gap-2 text-primary-foreground">
                    <div>
                      <p className="font-handwriting text-sm text-[#FDE5D7]">
                        Execução limpa &amp; credenciada
                      </p>
                      <p className="text-sm font-semibold text-primary-foreground sm:text-base">
                        Climatização residencial e comercial sem fios aparentes
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-xl bg-card/95 px-3 py-1 text-xs font-semibold text-foreground shadow-xs">
                      <MapPin
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      São Sebastião · SP
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Peça 2: Nota Real Google */}
            <a
              href={BUSINESS.googleMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group col-span-12 flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-2xs transition-colors hover:border-accent/50 sm:col-span-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-accent" aria-label="Nota 5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-accent text-accent"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-4">
                <p className="font-serif text-3xl leading-none text-foreground">
                  {BUSINESS.rating} ★
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  {BUSINESS.reviewCount} avaliações 5 estrelas no Google
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  100% de aprovação máxima verificada
                </p>
              </div>
            </a>

            {/* Peça 3: Disponibilidade 24h & Trajetória */}
            <div className="col-span-12 flex flex-col justify-between rounded-2xl bg-primary p-5 text-primary-foreground shadow-sm sm:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-primary-foreground/12 px-2.5 py-1 text-xs font-medium text-primary-foreground">
                  <Clock className="h-3.5 w-3.5 text-[#F2A07B]" aria-hidden="true" />
                  Seg a Dom · 24h
                </span>
                <span className="font-handwriting text-sm text-primary-foreground/80">
                  +10 anos
                </span>
              </div>

              <div className="mt-4">
                <p className="font-serif text-3xl leading-none">
                  Atendimento 24 horas
                </p>
                <p className="mt-1.5 text-sm text-primary-foreground/85">
                  Credenciado multimarcas em ar-condicionado e elétrica predial
                  ou residencial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
