"use client"

import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { evidencias } from "@/content/evidencias"
import { semanas } from "@/content/perfil"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const conEvidencia = new Set(evidencias.map((e) => e.semana))

export function WeeksGallery() {
  return (
    <section id="semanas" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="06"
          kicker="El curso, semana a semana"
          title="Dieciséis portadas, un semestre."
          note="las semanas marcadas tienen evidencia"
        />
        <Reveal>
          <Carousel opts={{ align: "start", loop: false }} className="mx-auto w-full">
            <CarouselContent className="-ml-5">
              {semanas.map((s) => (
                <CarouselItem key={s.semana} className="basis-[85%] pl-5 sm:basis-1/2 lg:basis-1/3">
                  <figure className="group h-full overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={s.portada}
                        alt={`Portada de la semana ${s.semana}: ${s.tema}`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 85vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {conEvidencia.has(s.semana) && (
                        <span className="absolute top-3 right-3 rounded-full bg-terracota px-3 py-1 text-xs font-medium text-primary-foreground shadow">
                          Evidencia
                        </span>
                      )}
                    </div>
                    <figcaption className="flex items-baseline gap-3 p-4">
                      <span className="font-mono text-xs text-terracota">S{String(s.semana).padStart(2, "0")}</span>
                      <span className="font-serif text-lg leading-snug">{s.tema}</span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex justify-end gap-2">
              <CarouselPrevious className="static size-11 translate-y-0 rounded-full bg-card" />
              <CarouselNext className="static size-11 translate-y-0 rounded-full bg-card" />
            </div>
          </Carousel>
        </Reveal>
      </div>
    </section>
  )
}
