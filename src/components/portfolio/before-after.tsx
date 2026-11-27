"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Play } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { evidencias, videoDe } from "@/content/evidencias"
import { antesYDespues, aspectos, diagnostico, sentimiento } from "@/content/perfil"
import { cn } from "cn"
import { DiagnosticRadar } from "./diagnostic-radar"
import { DriveDialog } from "./drive-dialog"
import { Polaroid } from "./polaroid"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

export function BeforeAfter() {
  const [activo, setActivo] = useState<string | null>(null)
  const primera = evidencias[0]
  const ultima = evidencias[evidencias.length - 1]

  return (
    <section id="antes-y-despues" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="04"
          kicker="Mi antes y después"
          title={
            <>
              De <span className="text-salvia italic">{sentimiento.julio.toLowerCase()}</span> a{" "}
              <span className="text-terracota italic">{sentimiento.hoy.toLowerCase()}</span>.
            </>
          }
          note="me volví a calificar del 1 al 5"
        />
        <Reveal>
          <p className="mb-12 max-w-3xl text-lg leading-relaxed text-ink/80">{antesYDespues.intro}</p>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="rounded-3xl border border-border bg-card p-4 md:p-8">
            <div className="flex items-center justify-center gap-6 text-sm">
              <span className="flex items-center gap-2">
                <span className="h-0.5 w-6 border-t-2 border-dashed border-salvia" /> Julio 2026
              </span>
              <span className="flex items-center gap-2">
                <span className="h-0.5 w-6 bg-terracota" /> Noviembre 2026
              </span>
            </div>
            <DiagnosticRadar />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="divide-y divide-border rounded-3xl border border-border bg-card">
              {diagnostico.map((d) => {
                const delta = d.hoy - d.julio
                const open = activo === d.corto
                return (
                  <li key={d.corto}>
                    <button
                      type="button"
                      onClick={() => setActivo(open ? null : d.corto)}
                      aria-expanded={open}
                      className="grid w-full grid-cols-[1fr_auto] items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-paper/60"
                    >
                      <span className="text-[15px]">{d.afirmacion}</span>
                      <span className="flex items-center gap-3">
                        <Scale julio={d.julio} hoy={d.hoy} />
                        <span
                          className={cn(
                            "w-9 rounded-full py-0.5 text-center font-mono text-xs",
                            delta > 0 ? "bg-terracota text-primary-foreground" : "bg-paper-deep text-muted-foreground",
                          )}
                        >
                          {delta > 0 ? `+${delta}` : "="}
                        </span>
                      </span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 font-hand text-xl text-terracota">
                        {d.julio} → {d.hoy}: {d.cambio}
                      </p>
                    </motion.div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <h3 className="mb-6 font-serif text-3xl font-medium tracking-tight md:text-4xl">Aspecto por aspecto</h3>
          <Tabs defaultValue={aspectos[0].aspecto}>
            <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-paper-deep p-1.5 group-data-horizontal/tabs:h-auto">
              {aspectos.map((a) => (
                <TabsTrigger
                  key={a.aspecto}
                  value={a.aspecto}
                  className="h-9 flex-none rounded-xl px-4 data-active:bg-card data-active:text-terracota data-active:shadow-sm"
                >
                  {a.aspecto}
                </TabsTrigger>
              ))}
            </TabsList>
            {aspectos.map((a) => (
              <TabsContent key={a.aspecto} value={a.aspecto} className="mt-4">
                <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr]">
                  <div className="rounded-2xl border border-border bg-card p-6">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-salvia uppercase">Al inicio</p>
                    <p className="mt-3 text-lg leading-relaxed">{a.inicio}</p>
                  </div>
                  <div className="hidden items-center font-hand text-4xl text-terracota md:flex">→</div>
                  <div className="rounded-2xl border border-terracota/30 bg-terracota-soft/50 p-6">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-terracota uppercase">Ahora</p>
                    <p className="mt-3 text-lg leading-relaxed">{a.ahora}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Dónde se nota: <span className="font-medium text-foreground">{a.evidencia}</span>
                </p>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <Reveal className="mt-20">
          <h3 className="font-serif text-3xl font-medium tracking-tight md:text-4xl">Compáralo tú</h3>
          <p className="mt-2 text-muted-foreground">Mi primer video y el más reciente, uno al lado del otro.</p>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
            {[
              { e: primera, label: "Antes", rot: -2 },
              { e: ultima, label: "Después", rot: 2 },
            ].map(({ e, label, rot }) => {
              const v = videoDe(e)
              return (
                <div key={e.slug}>
                  <Polaroid src={e.poster ?? e.imagen} objectTop={!e.poster} alt={e.titulo} caption={`${label.toLowerCase()} · semana ${e.semana}`} rotate={rot}>
                    {v && (
                      <DriveDialog
                        recurso={v}
                        titulo={`${label}: ${e.titulo}`}
                        trigger={
                          <button
                            type="button"
                            aria-label={`Reproducir ${e.titulo}`}
                            className="group/play absolute inset-0 grid place-items-center bg-ink/10 transition-colors hover:bg-ink/30"
                          >
                            <span className="grid size-16 place-items-center rounded-full bg-paper/95 shadow-lg transition-transform group-hover/play:scale-110">
                              <Play className="ml-1 size-6 fill-terracota text-terracota" />
                            </span>
                          </button>
                        }
                      />
                    )}
                  </Polaroid>
                </div>
              )
            })}
          </div>
        </Reveal>

        <Reveal className="mt-20 rounded-3xl bg-ink p-8 text-paper md:p-12">
          <p className="font-serif text-2xl leading-snug md:text-3xl [font-variation-settings:'SOFT'_100]">
            {antesYDespues.cierre}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Scale({ julio, hoy }: { julio: number; hoy: number }) {
  return (
    <span className="relative hidden h-2 w-28 rounded-full bg-paper-deep sm:block" aria-label={`De ${julio} a ${hoy} sobre 5`}>
      <motion.span
        initial={{ width: `${(julio / 5) * 100}%` }}
        whileInView={{ width: `${(hoy / 5) * 100}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 left-0 rounded-full bg-terracota"
      />
      <span
        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-salvia bg-card"
        style={{ left: `${(julio / 5) * 100}%` }}
      />
    </span>
  )
}
