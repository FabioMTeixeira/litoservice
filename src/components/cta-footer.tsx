import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  Wind,
} from "lucide-react";
import { BUSINESS } from "@/data/business";

export function CtaFooter() {
  return (
    <>
      {/* CTA Final: Faixa Escura de Alto Contraste (cta-dark-band) */}
      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-handwriting text-base text-[#F2A07B]">
                Agenda aberta 24 horas · Litoral Norte SP
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Agende sua instalação, manutenção ou revisão elétrica hoje.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Atendimento direto com {BUSINESS.ownerName} em São Sebastião,
                Ilhabela, Caraguatatuba e Ubatuba. Escolha seu horário pelo
                SimplesAgenda ou ligue agora.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
              <a
                href={BUSINESS.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Agendar online (SimplesAgenda)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/8 px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/15"
                >
                  <Phone className="h-4 w-4 text-[#F2A07B]" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS.googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/8 px-4 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/15"
                >
                  <MapPin className="h-4 w-4 text-[#F2A07B]" aria-hidden="true" />
                  <span>Perfil Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Limpo */}
      <footer className="border-t border-primary-foreground/15 bg-primary py-10 text-primary-foreground/75">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-foreground/10 text-primary-foreground">
              <Wind className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-primary-foreground">
                {BUSINESS.legalName}
              </p>
              <p className="mt-0.5 text-primary-foreground/70">
                São Sebastião · Ilhabela · Caraguatatuba · Ubatuba
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F2A07B]" aria-hidden="true" />
              {BUSINESS.hoursSummary}
            </span>
            <a
              href={BUSINESS.phoneHref}
              className="font-medium text-primary-foreground hover:underline"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.googleMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground hover:underline"
            >
              Nota {BUSINESS.rating} ★ ({BUSINESS.reviewCount} avaliações)
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
