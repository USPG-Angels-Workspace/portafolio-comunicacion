import { cn } from "cn"
import { Reveal } from "./reveal"

export function SectionHeading({
  index,
  kicker,
  title,
  note,
  className,
}: {
  index: string
  kicker: string
  title: React.ReactNode
  note?: string
  className?: string
}) {
  return (
    <Reveal className={cn("relative mb-12 md:mb-16", className)}>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        <span className="text-terracota">{index}</span>
        <span className="h-px w-10 bg-current opacity-40" />
        {kicker}
      </p>
      <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] font-medium tracking-tight text-balance md:text-6xl [font-variation-settings:'SOFT'_100,'WONK'_1]">
        {title}
      </h2>
      {note && (
        <p className="mt-4 -rotate-2 font-hand text-2xl text-terracota md:absolute md:top-2 md:right-0 md:mt-0 md:max-w-[16rem] md:rotate-3">
          {note}
        </p>
      )}
    </Reveal>
  )
}
