import { Download } from "lucide-react"
import { perfil } from "@/content/perfil"
import { VoiceWave } from "./voice-wave"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20 pb-10 text-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <p className="font-hand text-3xl text-terracota">gracias por escuchar —</p>
        <h2 className="mt-2 font-serif text-5xl font-medium tracking-tight md:text-7xl [font-variation-settings:'SOFT'_100,'WONK'_1]">
          {perfil.nombre}
        </h2>
        <div className="mt-10 grid gap-8 border-t border-paper/15 pt-8 text-sm text-paper/70 md:grid-cols-3">
          <div>
            <p>{perfil.carrera}</p>
            <p>{perfil.universidad}</p>
            <p>Carné {perfil.carne}</p>
          </div>
          <div>
            <p>
              {perfil.curso} · {perfil.seccion}
            </p>
            <p>Docente: {perfil.docente}</p>
            <p>{perfil.fecha}</p>
          </div>
          <div className="md:text-right">
            <a
              href="/docs/portafolio-angel-rodriguez.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 font-medium text-ink transition-colors hover:bg-terracota hover:text-paper"
            >
              <Download className="size-4" /> Portafolio en PDF
            </a>
          </div>
        </div>
      </div>
      <div className="pointer-events-none mt-12 opacity-40">
        <VoiceWave className="h-24" amplitude={0.6} />
      </div>
    </footer>
  )
}
