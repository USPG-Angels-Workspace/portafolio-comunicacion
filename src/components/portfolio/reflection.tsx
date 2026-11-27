import { proximaExposicion, puntoDePartida, reflexion } from "@/content/perfil"
import { Reveal } from "./reveal"
import { SectionHeading } from "./section-heading"

const TONOS = ["bg-card", "bg-salvia-soft/70", "bg-terracota-soft/60", "bg-[#f6e7c4]/70"]

export function Reflection() {
  return (
    <section id="reflexion" className="relative scroll-mt-24 bg-paper-deep/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          index="05"
          kicker="Reflexión final"
          title={
            <>
              Lo que me llevo del curso, <em className="text-terracota">en mis palabras</em>.
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {reflexion.map((r, i) => (
            <Reveal
              key={r.titulo}
              delay={i * 0.08}
              className={`group relative rounded-3xl border border-border p-7 transition-transform duration-500 hover:-translate-y-1 md:p-9 ${TONOS[i]}`}
            >
              <span className="font-serif text-6xl leading-none text-terracota/25 italic">0{i + 1}</span>
              <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight md:text-3xl">{r.titulo}</h3>
              {r.parrafos.map((p) => (
                <p key={p.slice(0, 20)} className="mt-4 text-[16px] leading-7 text-ink/80">
                  {p}
                </p>
              ))}
            </Reveal>
          ))}
        </div>

        <Reveal className="relative mx-auto mt-24 max-w-3xl text-center">
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            Respuesta a la cápsula del tiempo
          </p>
          <p className="mt-6 font-hand text-2xl text-muted-foreground md:text-3xl">
            Julio: «{puntoDePartida.capsula}»
          </p>
          <p className="mt-8 font-serif text-5xl leading-tight font-medium tracking-tight text-balance md:text-7xl [font-variation-settings:'SOFT'_100,'WONK'_1]">
            Hoy puedo responder <span className="scribble text-terracota italic">que sí.</span>
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-16 max-w-xl">
          <div className="relative -rotate-1 rounded-sm bg-[#fffdf8] p-6 shadow-[0_18px_40px_-20px_rgb(31_26_23/0.4)]">
            <span className="tape -top-3 left-6 -rotate-6" />
            <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Lo que sigue</p>
            <p className="mt-2 font-hand text-2xl leading-snug">{proximaExposicion}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
