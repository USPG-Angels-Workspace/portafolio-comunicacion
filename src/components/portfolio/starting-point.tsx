import { diagnostico, perfil, puntoDePartida } from "@/content/perfil"
import { DriveDialog } from "./drive-dialog"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function StartingPoint() {
  return (
    <section id="partida" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="02"
          kicker="Mi punto de partida"
          title={
            <>
              17 de julio de 2026: me califiqué con un <span className="text-terracota italic">2 de 5</span> en
              seguridad.
            </>
          }
          note="el diagnóstico inicial, primera clase"
        />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="notebook relative rounded-2xl border border-border bg-card py-8 pr-6 pl-16 shadow-sm md:pr-10">
            <div className="space-y-6 text-[17px] leading-8 text-ink/85">
              {puntoDePartida.parrafos.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="-rotate-1 rounded-md bg-salvia-soft p-4 shadow-sm">
                <p className="font-mono text-[11px] tracking-widest text-salvia uppercase">Mayor fortaleza</p>
                <p className="mt-1 font-hand text-2xl">{puntoDePartida.fortaleza}</p>
              </div>
              <div className="rotate-1 rounded-md bg-terracota-soft p-4 shadow-sm">
                <p className="font-mono text-[11px] tracking-widest text-terracota uppercase">Mayor dificultad</p>
                <p className="mt-1 font-hand text-2xl">{puntoDePartida.dificultad}</p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1} className="relative rounded-2xl border border-border bg-card p-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                Diagnóstico inicial · autoevaluación
              </p>
              <ul className="mt-5 space-y-3">
                {diagnostico.map((d) => (
                  <li key={d.corto} className="grid grid-cols-[7.5rem_1fr_1.5rem] items-center gap-3 text-sm">
                    <span className="truncate text-ink/75" title={d.afirmacion}>
                      {d.corto}
                    </span>
                    <span className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          className={`h-2 flex-1 rounded-full ${
                            n <= d.julio ? (d.julio <= 2 ? "bg-terracota" : "bg-ink/70") : "bg-paper-deep"
                          }`}
                        />
                      ))}
                    </span>
                    <span className="text-right font-mono text-xs tabular-nums">{d.julio}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="relative">
              <div className="relative rotate-[1.5deg] rounded-sm bg-[#fffdf8] p-7 shadow-[0_18px_40px_-20px_rgb(31_26_23/0.4)]">
                <span className="tape -top-3 right-8 rotate-6" />
                <div className="absolute top-5 right-5 grid size-16 rotate-12 place-items-center rounded-full border-2 border-dashed border-terracota/60 text-center font-mono text-[9px] leading-tight text-terracota uppercase">
                  cápsula
                  <br />
                  del tiempo
                </div>
                <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  Para mi yo del futuro
                </p>
                <p className="mt-4 pr-14 font-hand text-[1.7rem] leading-snug text-ink">«{puntoDePartida.capsula}»</p>
                <p className="mt-4 text-right font-hand text-xl text-terracota">— Angel, julio 2026</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-12 flex flex-col gap-4 rounded-2xl border border-dashed border-border p-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-ink/80">{puntoDePartida.analisis}</p>
          <DriveDialog
            recurso={{ tipo: "pdf", etiqueta: "Ver el análisis", url: perfil.analisisS01 }}
            titulo="Semana 1 · Análisis de «Zombies en las aulas»"
            className="shrink-0"
          />
        </Reveal>
      </div>
    </section>
  )
}
