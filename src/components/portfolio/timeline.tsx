"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { evidencias } from "@/content/evidencias"
import { EvidenceCard } from "./evidence-card"
import { SectionHeading } from "./section-heading"

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section id="evidencias" className="relative scroll-mt-24 bg-paper-deep/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="03"
          kicker="Mis evidencias"
          title={
            <>
              Cinco trabajos, en orden, que muestran <em className="text-terracota">cómo cambié</em>.
            </>
          }
          note="toca una foto para ver el video"
        />

        <div ref={ref} className="relative">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-border md:left-1/2" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute top-0 bottom-0 left-4 w-[3px] origin-top -translate-x-px rounded-full bg-terracota md:left-1/2"
          />
          <div className="flex flex-col gap-24 md:gap-32">
            {evidencias.map((e, i) => (
              <EvidenceCard key={e.slug} evidencia={e} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
