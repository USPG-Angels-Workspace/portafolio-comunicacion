"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { motion, useScroll, useSpring, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { VoiceWave } from "./voice-wave"

export const NAV = [
  { href: "/#partida", label: "Punto de partida" },
  { href: "/#evidencias", label: "Evidencias" },
  { href: "/#antes-y-despues", label: "Antes y después" },
  { href: "/#reflexion", label: "Reflexión" },
  { href: "/#entregas", label: "Mis entregas" },
]

export function SiteHeader() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const chaos = useTransform(progress, [0, 0.85], [1, 0])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <div className="mx-auto flex max-w-6xl items-center gap-4 rounded-full border border-border/70 bg-card/75 py-2 pr-2 pl-5 shadow-[0_8px_30px_-12px_rgb(31_26_23/0.25)] backdrop-blur-md">
        <Link href="/" className="flex shrink-0 items-baseline gap-2">
          <span className="font-serif text-lg font-semibold tracking-tight [font-variation-settings:'SOFT'_100]">
            Angel R.
          </span>
          <span className="hidden font-hand text-lg text-terracota sm:inline">comunicación oral</span>
        </Link>

        <div className="hidden w-20 opacity-90 md:block lg:w-28" title="Mi voz se estabiliza conforme avanzas">
          <VoiceWave chaos={chaos} amplitude={0.9} className="h-6" />
        </div>

        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button
          className="ml-auto h-9 rounded-full px-4 lg:ml-1"
          nativeButton={false}
          render={<a href="/docs/portafolio-angel-rodriguez.pdf" target="_blank" rel="noreferrer" />}
        >
          PDF
        </Button>

        <Sheet>
          <SheetTrigger render={<Button variant="ghost" size="icon-lg" className="rounded-full lg:hidden" />}>
            <Menu />
            <span className="sr-only">Abrir menú</span>
          </SheetTrigger>
          <SheetContent side="right" className="bg-paper">
            <SheetTitle className="px-6 pt-6 font-serif text-2xl">Índice</SheetTitle>
            <nav className="flex flex-col gap-1 px-4 pb-6">
              {NAV.map((item, i) => (
                <SheetClose
                  key={item.href}
                  render={<a href={item.href} />}
                  className="flex items-baseline gap-3 rounded-lg px-2 py-3 text-lg hover:bg-secondary"
                >
                  <span className="font-mono text-xs text-terracota">0{i + 2}</span>
                  {item.label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <motion.div
        style={{ scaleX: progress }}
        className="mx-auto mt-1 h-0.5 max-w-6xl origin-left rounded-full bg-terracota/70"
      />
    </header>
  )
}
