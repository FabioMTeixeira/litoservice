"use client";

import { useState } from "react";
import { CalendarCheck, ChevronDown, Clock, MapPin } from "lucide-react";
import { BUSINESS, FAQS } from "@/data/business";

export function CoverageFaq() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="cobertura"
      className="bg-card/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Área de Atendimento no Litoral Norte */}
          <div className="lg:col-span-5">
            <p className="font-handwriting text-base font-medium text-accent">
              Área de atuação
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Atendimento no local em todo o Litoral Norte.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Operamos com deslocamento direto até sua casa, condomínio ou
              empresa ({BUSINESS.serviceMode.toLowerCase()}).
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {BUSINESS.cities.map((city) => (
                <div
                  key={city}
                  className="flex items-center gap-2 rounded-2xl border border-border/80 bg-card px-4 py-3 text-sm font-semibold text-foreground shadow-2xs"
                >
                  <MapPin
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{city}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-border/80 bg-secondary/70 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{BUSINESS.hoursSummary}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Reserve sua visita técnica online em poucos cliques pelo
                SimplesAgenda ou fale diretamente pelo telefone {BUSINESS.phoneDisplay}.
              </p>
              <a
                href={BUSINESS.bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Abrir agenda online</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Perguntas Frequentes */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
              Dúvidas frequentes
            </h3>

            <div className="mt-6 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-border/80 bg-card"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      onClick={() => setOpenId(isOpen ? "" : faq.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-accent transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="border-t border-border/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
