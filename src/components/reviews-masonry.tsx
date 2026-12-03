import { ArrowUpRight, MessageSquareQuote, Star } from "lucide-react";
import { BUSINESS, REVIEWS } from "@/data/business";

export function ReviewsMasonry() {
  return (
    <section
      id="avaliacoes"
      className="border-b border-border/70 bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-handwriting text-base font-medium text-accent">
              Reputação verificada no Google Maps
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              Nota {BUSINESS.rating} ★ com {BUSINESS.reviewCount} avaliações 5
              estrelas de clientes reais.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {BUSINESS.highlightsTags.map((tag) => (
                <span
                  key={tag.label}
                  className="rounded-xl border border-border/80 bg-card px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  {tag.label} ({tag.count})
                </span>
              ))}
            </div>
            <a
              href={BUSINESS.googleMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-border bg-secondary px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/60 hover:bg-card"
            >
              <span>Ver no Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Grade Masonry Assimétrica (5 avaliações reais + card resumo Google Maps fechando 6 blocos) */}
        <div className="mt-10 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="break-inside-avoid rounded-2xl border border-border/80 bg-card p-6 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-xl bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground">
                  {review.serviceTag}
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${review.rating} de 5 estrelas`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-accent text-accent"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                “{review.quote}”
              </blockquote>

              <div className="mt-5 border-t border-border/60 pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {review.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {review.badge ? `${review.badge} · ` : ""}
                  {review.timeAgo}
                </p>
              </div>

              {review.ownerReply && (
                <div className="mt-4 border-l-2 border-accent/60 pl-3.5 text-xs leading-relaxed text-muted-foreground">
                  <p className="flex items-center gap-1.5 font-semibold text-foreground">
                    <MessageSquareQuote
                      className="h-3.5 w-3.5 text-accent"
                      aria-hidden="true"
                    />
                    <span>Resposta da Litoservice</span>
                  </p>
                  <p className="mt-1">{review.ownerReply}</p>
                </div>
              )}
            </article>
          ))}

          <article className="break-inside-avoid rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm">
            <p className="font-handwriting text-sm text-[#F2A07B]">
              100% nota máxima no Google
            </p>
            <p className="mt-2 font-serif text-3xl leading-none">
              {BUSINESS.rating} ★ ({BUSINESS.reviewCount} avaliações)
            </p>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85">
              Todas as avaliações registradas no perfil oficial da Litoservice são
              de 5 estrelas, destacando rapidez, educação e preço justo.
            </p>
            <a
              href={BUSINESS.googleMapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              <span>Ler todas no Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
