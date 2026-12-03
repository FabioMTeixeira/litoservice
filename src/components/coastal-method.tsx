import { Award, ShieldCheck } from "lucide-react";
import ElasticLine from "@/components/fancy/physics/elastic-line";
import { CoastalWaterFrame } from "@/components/shader-wrappers";
import { BUSINESS, PROCESS_STEPS } from "@/data/business";

export function CoastalMethod() {
  return (
    <section
      id="metodo"
      className="border-b border-border/70 bg-card/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bloco 1: Proteção Costeira (Water Shader) + Assinatura Caligráfica do Ataíde */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <CoastalWaterFrame
              src="/images/coastal-litoral-norte.jpg"
              alt="Arquitetura residencial aberta no Litoral Norte cercada pela Mata Atlântica e brisa costeira"
            />
            <p className="mt-3 font-handwriting text-sm text-muted-foreground">
              Climatização preparada para o clima úmido e a maresia do Litoral
              Norte paulista.
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="font-handwriting text-base font-medium text-accent">
              Compromisso de quem acompanha cada obra
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Da escolha do aparelho certo à manutenção que dura anos.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Quem mora ou tem imóvel de temporada em São Sebastião e região
              sabe que maresia, oscilação elétrica e instalações improvisadas
              reduzem a vida útil do ar-condicionado. Há mais de uma década,{" "}
              <strong className="font-semibold text-foreground">
                {BUSINESS.ownerName}
              </strong>{" "}
              atende pessoalmente cada cliente com orientação honesta antes da
              compra, organização no local e preço justo.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Credenciado Multimarcas</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Execução alinhada às especificações dos fabricantes para
                  preservar sua garantia.
                </p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <ShieldCheck
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>Relação de Longo Prazo</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Clientes que retornam há mais de 10 anos pela confiança,
                  pontualidade e educação.
                </p>
              </div>
            </div>

            {/* Selo de Assinatura em PetricorCaligrafia (sem nested card) */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-b border-border/80 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Responsável técnico
                </p>
                <p className="mt-1 font-caligrafia text-3xl leading-none text-foreground sm:text-[2.15rem]">
                  Ataíde · Litoservice
                </p>
              </div>
              <span className="font-handwriting text-sm font-medium text-accent">
                +10 anos no Litoral Norte
              </span>
            </div>
          </div>
        </div>

        {/* Divisor Interativo Fancy: ElasticLine */}
        <div className="my-12 flex flex-col items-center gap-2 sm:my-16">
          <div className="h-10 w-full text-border">
            <ElasticLine strokeWidth={1.25} grabThreshold={6} releaseThreshold={36} />
          </div>
          <span className="font-handwriting text-xs text-muted-foreground">
            Do primeiro contato ao pós-venda · 01 → 04
          </span>
        </div>

        {/* Bloco 2: Timeline Processo 01 → 04 */}
        <div>
          <div className="max-w-xl">
            <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
              Como funciona nosso atendimento em 4 etapas
            </h3>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-handwriting text-3xl font-semibold text-accent">
                      {step.number}
                    </span>
                    <span className="rounded-xl bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground">
                      {step.detail}
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-xl text-foreground">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
