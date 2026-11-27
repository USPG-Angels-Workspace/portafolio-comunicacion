"use client"

import { ExternalLink, FileText, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { drivePreview, type Recurso } from "@/lib/schemas"
import { cn } from "cn"

/** Abre un archivo de Google Drive (video o PDF) incrustado en un diálogo. */
export function DriveDialog({
  recurso,
  titulo,
  trigger,
  variant = "outline",
  className,
}: {
  recurso: Recurso
  titulo: string
  trigger?: React.ReactElement
  variant?: "default" | "outline" | "secondary" | "ghost"
  className?: string
}) {
  const isVideo = recurso.tipo === "video"
  const Icon = isVideo ? Play : FileText
  return (
    <Dialog>
      <DialogTrigger
        render={
          trigger ?? (
            <Button variant={variant} className={cn("h-10 rounded-full px-4", className)} />
          )
        }
      >
        {!trigger && (
          <>
            <Icon data-icon="inline-start" />
            {recurso.etiqueta}
          </>
        )}
      </DialogTrigger>
      <DialogContent className="gap-3 bg-card p-3 sm:max-w-5xl md:p-4">
        <DialogHeader className="pr-10">
          <DialogTitle className="font-serif text-xl">{titulo}</DialogTitle>
          <DialogDescription>
            {recurso.etiqueta} · alojado en Google Drive.{" "}
            <a href={recurso.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">
              Abrir en Drive <ExternalLink className="size-3" />
            </a>
          </DialogDescription>
        </DialogHeader>
        <div
          className={cn(
            "overflow-hidden rounded-lg bg-ink/90",
            isVideo ? "aspect-video" : "h-[75vh]",
          )}
        >
          <iframe
            src={drivePreview(recurso.url)}
            title={`${titulo} · ${recurso.etiqueta}`}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
            className="size-full border-0"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
