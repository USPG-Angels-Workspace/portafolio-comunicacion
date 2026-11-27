"use client"

import Link from "next/link"
import { ArrowUpRight, Play } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { videoDe } from "@/content/evidencias"
import type { Evidencia } from "@/lib/schemas"
import { cn } from "cn"
import { DriveDialog } from "./drive-dialog"
import { Polaroid } from "./polaroid"
import { Reveal } from "./reveal"

const PESTANAS = [
  { value: "hice", label: "Qué hice" },
  { value: "aprendi", label: "Qué aprendí" },
  { value: "mejore", label: "Qué mejoré" },
] as const

export function EvidenceCard({ evidencia: e, index }: { evidencia: Evidencia; index: number }) {
  const flip = index % 2 === 1
  const video = videoDe(e)

  const foto = (
    <Polaroid
      src={e.poster ?? e.imagen}
      objectTop={!e.poster}
      alt={`${e.titulo} · semana ${e.semana}`}
      caption={`semana ${e.semana} · ${e.habilidad.toLowerCase()}`}
      rotate={flip ? 2.5 : -2.5}
    >
      {video && (
        <DriveDialog
          recurso={video}
          titulo={`Evidencia ${e.numero} · ${e.titulo}`}
          trigger={
            <button
              type="button"
              className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors hover:bg-ink/25"
              aria-label={`Reproducir el video de la evidencia ${e.numero}`}
            />
          }
        />
      )}
      {video && (
        <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/95 px-3 py-1 text-xs font-medium shadow">
          <Play className="size-3 fill-current" /> Ver video
        </span>
      )}
    </Polaroid>
  )

  return (
    <article className="relative grid gap-10 md:grid-cols-2 md:gap-16">
      {/* nodo de la línea de tiempo */}
      <span className="absolute top-2 left-4 z-10 grid size-9 -translate-x-1/2 place-items-center rounded-full border-2 border-terracota bg-paper font-mono text-xs font-semibold text-terracota md:left-1/2">
        {e.numero}
      </span>

      <Reveal className={cn("pl-12 md:pl-0", flip ? "md:order-2 md:pl-10" : "md:pr-10")} y={40}>
        {foto}
      </Reveal>

      <Reveal className={cn("pl-12 md:pl-0", flip ? "md:order-1 md:pr-10 md:text-right" : "md:pl-10")} delay={0.1}>
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          Semana {String(e.semana).padStart(2, "0")} · {e.actividad}
        </p>
        <h3 className="mt-3 font-serif text-3xl leading-tight font-medium tracking-tight text-balance md:text-4xl [font-variation-settings:'SOFT'_100]">
          {e.titulo}
        </h3>
        <span className="mt-3 inline-block rounded-full bg-salvia-soft px-3 py-0.5 text-xs font-medium text-salvia">
          {e.habilidad}
        </span>

        <Tabs defaultValue="hice" className={cn("mt-6", flip && "md:items-end")}>
          <TabsList className="h-auto rounded-full bg-paper-deep p-1 group-data-horizontal/tabs:h-auto">
            {PESTANAS.map((t) => (
              <TabsTrigger
                key={t.value}
                value={t.value}
                className="h-8 rounded-full px-3 text-[13px] data-active:bg-card data-active:text-terracota data-active:shadow-sm"
              >
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {PESTANAS.map((t) => (
            <TabsContent
              key={t.value}
              value={t.value}
              className="mt-3 min-h-40 text-left text-[16px] leading-7 text-ink/80 data-[hidden]:hidden"
            >
              {e[t.value].map((p) => (
                <p key={p.slice(0, 24)} className="animate-in duration-500 fade-in-0 slide-in-from-bottom-1">
                  {p}
                </p>
              ))}
            </TabsContent>
          ))}
        </Tabs>

        <div className={cn("mt-6 flex flex-wrap items-center gap-2", flip && "md:justify-end")}>
          {e.recursos.map((r) => (
            <DriveDialog
              key={r.url}
              recurso={r}
              titulo={`Evidencia ${e.numero} · ${e.titulo}`}
              variant={r.tipo === "video" ? "default" : "outline"}
            />
          ))}
          <Link
            href={`/evidencias/${e.slug}`}
            className="group inline-flex h-10 items-center gap-1 rounded-full px-3 text-sm text-muted-foreground hover:text-foreground"
          >
            Ver detalle
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>
    </article>
  )
}
