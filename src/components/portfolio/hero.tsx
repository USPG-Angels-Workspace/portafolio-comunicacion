"use client"

import { useEffect } from "react"
import { ArrowDown } from "lucide-react"
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react"
import { perfil, presentacion } from "@/content/perfil"
import { NumberTicker } from "./number-ticker"
import { Polaroid } from "./polaroid"
import { VoiceWave } from "./voice-wave"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const chaos = useMotionValue(1)
  const reduce = useReducedMotion()

  // La onda empieza nerviosa y se calma: la voz que ganó seguridad.
  useEffect(() => {
    if (reduce) {
      chaos.set(0.1)
      return
    }
    const c = animate(chaos, 0.12, { duration: 5, delay: 0.6, ease: "easeInOut" })
    return () => c.stop()
  }, [chaos, reduce])

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-16 md:pt-40">
      <div className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 md:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-border bg-card/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase"
          >
            <span className="size-1.5 rounded-full bg-terracota" />
            {perfil.curso} · {perfil.seccion} · 2026
          </motion.p>

          <h1 className="font-serif text-[clamp(2.75rem,7.5vw,5.75rem)] leading-[0.95] font-medium tracking-[-0.03em] text-balance [font-variation-settings:'SOFT'_100,'WONK'_1]">
            {["De", "mi", "primer", "video", "a"].map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: "0.4em", filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease }}
                className="mr-[0.22em] inline-block"
              >
                {w}
              </motion.span>
            ))}
            <motion.em
              initial={{ opacity: 0, y: "0.4em", filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.5, ease }}
              className="scribble inline-block font-normal text-terracota italic"
            >
              hablar con seguridad.
            </motion.em>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease }}
            className="mt-8 max-w-xl space-y-4 text-lg leading-relaxed text-ink/80"
          >
            <p>{presentacion[0]}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#evidencias"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-terracota"
            >
              Ver mi recorrido
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{perfil.nombre}</span>
              <br />
              {perfil.carrera} · Carné {perfil.carne}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <Polaroid
            src="/posters/s03.webp"
            alt="Fotograma de mi primer video, semana 3"
            caption="semana 3 · mi primer video"
            rotate={-7}
            className="absolute -top-6 left-1 w-[62%] opacity-95 md:-left-8"
          />
          <Polaroid
            src="/posters/s13.webp"
            alt="Fotograma de mi video del segundo parcial, semana 13"
            caption="semana 13 · persuadir y responder"
            rotate={4}
            priority
            className="relative mt-28 ml-auto w-[78%]"
          />
          <p className="absolute bottom-[-2.5rem] left-[2%] rotate-[-6deg] font-hand text-2xl text-salvia md:bottom-[-1rem]">
            10 semanas después ↗
          </p>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-4 md:px-6">
        <VoiceWave chaos={chaos} className="h-28 md:h-36" />
        <div className="mt-2 flex justify-between font-hand text-lg text-muted-foreground">
          <span>julio: voz insegura</span>
          <span>noviembre: voz segura</span>
        </div>
      </div>

      <div className="relative mx-auto mt-12 max-w-6xl px-4 md:px-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {[
          { label: "evidencias del curso", value: <NumberTicker to={5} /> },
          { label: "semanas de clase", value: <NumberTicker to={18} /> },
          {
            label: "seguridad de mi voz",
            value: (
              <>
                2<span className="mx-1 text-terracota">→</span>
                <NumberTicker from={2} to={5} />
              </>
            ),
          },
          {
            label: "si presentara hoy",
            value: (
              <span className="text-3xl md:text-4xl">
                <span className="text-muted-foreground line-through decoration-terracota/70">Neutral</span>{" "}
                Seguro
              </span>
            ),
          },
        ].map((s) => (
          <div key={s.label} className="bg-card px-5 py-6">
            <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">{s.label}</dt>
            <dd className="mt-2 font-serif text-5xl font-medium tabular-nums">{s.value}</dd>
          </div>
        ))}
      </dl>
      </div>
    </section>
  )
}
