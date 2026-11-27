"use client"

import { useState } from "react"
import Image from "next/image"
import { AudioLines, ExternalLink, FileText, Image as ImageIcon, Play, Presentation } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { entregas } from "@/content/perfil"
import { drivePreview, type Entrega } from "@/lib/schemas"
import { cn } from "cn"
import { SectionHeading } from "./section-heading"

const FILTROS = [
  { id: "todo", label: "Todo" },
  { id: "pdf", label: "Documentos" },
  { id: "video", label: "Videos y audio" },
  { id: "presentacion", label: "Presentación" },
] as const
type Filtro = (typeof FILTROS)[number]["id"]

const ICONO = { pdf: FileText, imagen: ImageIcon, video: Play, audio: AudioLines, presentacion: Presentation }
const ETIQUETA = { pdf: "PDF", imagen: "Imagen", video: "Video", audio: "Audio", presentacion: "Canva" }

function coincide(e: Entrega, f: Filtro) {
  if (f === "todo") return true
  if (f === "pdf") return e.tipo === "pdf" || e.tipo === "imagen"
  if (f === "video") return e.tipo === "video" || e.tipo === "audio"
  return e.tipo === f
}

export function DeliveriesGallery() {
  const [filtro, setFiltro] = useState<Filtro>("todo")
  const visibles = entregas.filter((e) => coincide(e, filtro))

  return (
    <section id="entregas" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="06"
          kicker="Mis entregas del curso"
          title={
            <>
              Todo lo que <em className="text-terracota">escribí, grabé y diseñé</em>, semana a semana.
            </>
          }
          note="toca una para abrirla"
        />

        <div role="tablist" aria-label="Filtrar entregas" className="mb-10 flex flex-wrap gap-2">
          {FILTROS.map((f) => {
            const n = entregas.filter((e) => coincide(e, f.id)).length
            const activo = filtro === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activo}
                onClick={() => setFiltro(f.id)}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                  activo
                    ? "border-ink bg-ink text-paper"
                    : "border-border bg-card text-muted-foreground hover:border-ink/30 hover:text-foreground",
                )}
              >
                {f.label}
                <span className={cn("font-mono text-xs", activo ? "text-paper/60" : "text-muted-foreground/70")}>{n}</span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibles.map((e, i) => (
              <motion.div
                key={`${e.tipo}-${e.semana}-${e.titulo}`}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Tarjeta entrega={e} rotate={[-1.5, 1, -0.5, 1.5][i % 4]} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Tarjeta({ entrega: e, rotate }: { entrega: Entrega; rotate: number }) {
  const Icono = ICONO[e.tipo]
  const apaisado = e.tipo === "video" || e.tipo === "presentacion" || e.tipo === "audio"
  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            style={{ "--r": `${rotate}deg` } as React.CSSProperties}
            className="group block w-full rotate-(--r) text-left transition-transform duration-500 hover:rotate-0"
          />
        }
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-white shadow-[0_14px_30px_-16px_rgb(31_26_23/0.45),0_1px_3px_rgb(31_26_23/0.1)] ring-1 ring-ink/5 transition-shadow group-hover:shadow-[0_22px_40px_-16px_rgb(31_26_23/0.5)]">
          {apaisado ? (
            <div className="absolute inset-0 flex flex-col bg-ink">
              <div className="relative mt-auto aspect-video">
                <Image src={e.imagen} alt={`Vista previa: ${e.titulo}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="mb-auto px-3 pt-3 font-hand text-lg leading-tight text-paper/80">
                {e.tipo === "video" ? "▶ reproducir" : e.tipo === "audio" ? "♪ escuchar" : "6 diapositivas →"}
              </div>
            </div>
          ) : (
            <Image
              src={e.imagen}
              alt={`Página de mi entrega: ${e.titulo}`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className={e.tipo === "imagen" ? "object-contain p-2" : "object-cover object-top"}
            />
          )}
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-ink/85 px-2 py-0.5 font-mono text-[10px] text-paper">
            S{String(e.semana).padStart(2, "0")} · <Icono className="size-2.5" /> {ETIQUETA[e.tipo]}
          </span>
          {e.evidencia && (
            <span className="absolute top-2 right-2 rounded-full bg-terracota px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
              Evidencia {e.evidencia}
            </span>
          )}
        </div>
        <p className="mt-3 font-serif text-[17px] leading-snug group-hover:text-terracota">{e.titulo}</p>
        <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{e.descripcion}</p>
      </DialogTrigger>

      <DialogContent className="gap-3 bg-card p-3 sm:max-w-5xl md:p-4">
        <DialogHeader className="pr-10">
          <DialogTitle className="font-serif text-xl">
            Semana {e.semana} · {e.titulo}
          </DialogTitle>
          <DialogDescription>
            {e.descripcion}{" "}
            {(e.tipo === "pdf" || e.tipo === "video") && (
              <a
                href={e.tipo === "pdf" ? e.archivo : e.video}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1"
              >
                Abrir en otra pestaña <ExternalLink className="size-3" />
              </a>
            )}
          </DialogDescription>
        </DialogHeader>
        <Visor entrega={e} />
      </DialogContent>
    </Dialog>
  )
}

function Visor({ entrega: e }: { entrega: Entrega }) {
  switch (e.tipo) {
    case "pdf":
      return (
        <div className="h-[75vh] overflow-hidden rounded-lg bg-paper-deep">
          <iframe src={e.archivo} title={e.titulo} loading="lazy" className="size-full border-0" />
        </div>
      )
    case "imagen":
      return (
        <div className="relative h-[75vh] overflow-hidden rounded-lg bg-white">
          <Image src={e.imagen} alt={e.titulo} fill sizes="90vw" className="object-contain" />
        </div>
      )
    case "video":
      return (
        <div className="aspect-video overflow-hidden rounded-lg bg-ink">
          <iframe
            src={drivePreview(e.video)}
            title={e.titulo}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
            className="size-full border-0"
          />
        </div>
      )
    case "audio":
      return (
        <div className="grid gap-4 rounded-lg bg-paper-deep p-5 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="relative aspect-video overflow-hidden rounded-md bg-white">
            <Image src={e.imagen} alt={e.titulo} fill sizes="40vw" className="object-contain" />
          </div>
          <div>
            <p className="rounded-md border border-mostaza/50 bg-[#f6e7c4]/60 p-3 text-sm leading-relaxed">{e.autoria}</p>
            <audio controls preload="none" src={e.audio} className="mt-4 w-full">
              Tu navegador no puede reproducir este audio.
            </audio>
          </div>
        </div>
      )
    case "presentacion":
      return (
        <Carousel opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {e.diapositivas.map((src, n) => (
              <CarouselItem key={src}>
                <div className="relative aspect-video overflow-hidden rounded-lg bg-white">
                  <Image src={src} alt={`${e.titulo}, diapositiva ${n + 1}`} fill sizes="90vw" className="object-contain" />
                </div>
                <p className="mt-2 text-center font-mono text-xs text-muted-foreground">
                  {n + 1} / {e.diapositivas.length}
                </p>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 size-10 bg-card/90" />
          <CarouselNext className="right-2 size-10 bg-card/90" />
        </Carousel>
      )
  }
}
