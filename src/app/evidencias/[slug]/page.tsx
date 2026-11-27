import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { Reveal } from "@/components/portfolio/reveal"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"
import { evidencias, getEvidencia } from "@/content/evidencias"
import { drivePreview } from "@/lib/schemas"

export const dynamicParams = false

export function generateStaticParams() {
  return evidencias.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: PageProps<"/evidencias/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const e = getEvidencia(slug)
  return e ? { title: `Evidencia ${e.numero}: ${e.titulo}`, description: e.hice[0].slice(0, 160) } : {}
}

const BLOQUES = [
  { key: "hice", titulo: "¿Qué hice?" },
  { key: "aprendi", titulo: "¿Qué aprendí?" },
  { key: "mejore", titulo: "¿Qué mejoré o qué necesito mejorar?" },
] as const

export default async function EvidenciaPage({ params }: PageProps<"/evidencias/[slug]">) {
  const { slug } = await params
  const e = getEvidencia(slug)
  if (!e) notFound()

  const i = evidencias.indexOf(e)
  const prev = evidencias[i - 1]
  const next = evidencias[i + 1]
  const video = e.recursos.find((r) => r.tipo === "video")
  const pdfs = e.recursos.filter((r) => r.tipo === "pdf")

  return (
    <>
      <SiteHeader />
      <main className="flex-1 pt-32 pb-24">
        <article className="mx-auto max-w-4xl px-4 md:px-6">
          <Link href="/#evidencias" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> Volver al recorrido
          </Link>

          <Reveal className="mt-8">
            <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
              Evidencia {e.numero} · Semana {e.semana} · {e.actividad}
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] font-medium tracking-tight text-balance md:text-7xl [font-variation-settings:'SOFT'_100,'WONK'_1]">
              {e.titulo}
            </h1>
          </Reveal>

          <Reveal className="mt-10">
            {video ? (
              <div className="overflow-hidden rounded-2xl border border-border bg-ink shadow-xl">
                <div className="aspect-video">
                  <iframe
                    src={drivePreview(video.url)}
                    title={`${e.titulo} · video`}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                    className="size-full border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-border">
                <Image src={e.imagen} alt={`Página de mi entrega: ${e.titulo}`} fill priority sizes="(min-width: 896px) 896px, 100vw" className="object-cover object-top" />
              </div>
            )}
          </Reveal>

          <div className="mt-14 space-y-12">
            {BLOQUES.map((b, n) => (
              <Reveal key={b.key} className="grid gap-4 md:grid-cols-[12rem_1fr]">
                <h2 className="font-hand text-3xl text-terracota">
                  <span className="mr-2 font-mono text-xs text-muted-foreground">0{n + 1}</span>
                  {b.titulo}
                </h2>
                <div className="space-y-4 text-lg leading-8 text-ink/85">
                  {e[b.key].map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          {pdfs.map((pdf) => (
            <Reveal key={pdf.url} className="mt-16">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif text-2xl font-medium">{pdf.etiqueta}</h2>
                <a href={pdf.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                  Abrir en Drive <ExternalLink className="size-3.5" />
                </a>
              </div>
              <div className="h-[80vh] overflow-hidden rounded-2xl border border-border bg-card">
                <iframe src={drivePreview(pdf.url)} title={`${e.titulo} · ${pdf.etiqueta}`} loading="lazy" className="size-full border-0" />
              </div>
            </Reveal>
          ))}

          <nav className="mt-20 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={`/evidencias/${prev.slug}`} className="group rounded-2xl border border-border bg-card p-5 hover:border-terracota/50">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3" /> Anterior
                </span>
                <span className="mt-1 block font-serif text-xl">{prev.titulo}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/evidencias/${next.slug}`} className="group rounded-2xl border border-border bg-card p-5 text-right hover:border-terracota/50">
                <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  Siguiente <ArrowRight className="size-3" />
                </span>
                <span className="mt-1 block font-serif text-xl">{next.titulo}</span>
              </Link>
            )}
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
