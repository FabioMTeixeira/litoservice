import { CalendarCheck, Phone, Wind } from "lucide-react";
import { BUSINESS } from "@/data/business";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
            <Wind className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl tracking-tight text-foreground">
              {BUSINESS.shortName}
            </span>
            <span className="text-xs font-medium tracking-wide text-muted-foreground whitespace-nowrap">
              Ar-condicionado &amp; Elétrica
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex"
        >
          <a
            href="#especialidades"
            className="whitespace-nowrap transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 py-0.5"
          >
            Especialidades
          </a>
          <a
            href="#metodo"
            className="whitespace-nowrap transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 py-0.5"
          >
            Método
          </a>
          <a
            href="#avaliacoes"
            className="whitespace-nowrap transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 py-0.5"
          >
            Avaliações
          </a>
          <a
            href="#cobertura"
            className="whitespace-nowrap transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md px-1 py-0.5"
          >
            Litoral Norte
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="hidden whitespace-nowrap items-center gap-1.5 rounded-2xl border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-secondary sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <a
            href={BUSINESS.bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex whitespace-nowrap cursor-pointer items-center gap-1.5 rounded-2xl bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-4 sm:text-sm"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Agendar visita</span>
          </a>
        </div>
      </div>
    </header>
  );
}
