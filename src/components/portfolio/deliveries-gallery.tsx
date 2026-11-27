"use client"

import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { motion } from "motion/react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { entregas } from "@/content/perfil"
import type { Entrega } from "@/lib/schemas"
import { SectionHeading } from "./section-heading"

export function DeliveriesGallery() {
  return (
    <section id="entregas" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="06"
          kicker="Mis entregas del curso"
          title={
            <>
              Todo lo que <em className="text-terracota">escribí y preparé</em>, semana a semana.
            </>
          }
          note="toca una hoja para leerla"
        />

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {entregas.map((e, i) => (
            <motion.div
              key={e.archivo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Hoja entrega={e} rotate={[-1.5, 1, -0.5, 1.5][i % 4]} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Hoja({ entrega: e, rotate }: { entrega: Entrega; rotate: number }) {
  const esPdf = e.archivo.endsWith(".pdf")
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
          <Image
            src={e.imagen}
            alt={`Página de mi entrega: ${e.titulo}`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className={esPdf ? "object-cover object-top" : "object-contain p-2"}
          />
          <span className="absolute top-2 left-2 rounded-full bg-ink/85 px-2 py-0.5 font-mono text-[10px] text-paper">
            S{String(e.semana).padStart(2, "0")}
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
      <DialogContent className="gap-3 bg-card p-3 sm:max-w-4xl md:p-4">
        <DialogHeader className="pr-10">
          <DialogTitle className="font-serif text-xl">
            Semana {e.semana} · {e.titulo}
          </DialogTitle>
          <DialogDescription>
            {e.descripcion}{" "}
            <a href={e.archivo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">
              Abrir en otra pestaña <ExternalLink className="size-3" />
            </a>
          </DialogDescription>
        </DialogHeader>
        <div className="h-[75vh] overflow-hidden rounded-lg bg-paper-deep">
          {esPdf ? (
            <iframe src={e.archivo} title={e.titulo} loading="lazy" className="size-full border-0" />
          ) : (
            <div className="relative size-full">
              <Image src={e.archivo} alt={e.titulo} fill sizes="90vw" className="object-contain" />
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
