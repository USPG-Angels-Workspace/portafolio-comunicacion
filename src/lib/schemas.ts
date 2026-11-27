import { z } from "zod"

const driveUrl = z
  .string()
  .regex(
    /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view$/,
    "Debe ser un enlace de Google Drive del tipo /file/d/<id>/view",
  )

export const recursoSchema = z.object({
  tipo: z.enum(["pdf", "video"]),
  etiqueta: z.string().min(1),
  url: driveUrl,
})

export const evidenciaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  numero: z.number().int().min(1).max(6),
  semana: z.number().int().min(1).max(20),
  titulo: z.string().min(1),
  actividad: z.string().min(1),
  portada: z.string().startsWith("/"),
  poster: z.string().startsWith("/").optional(),
  habilidad: z.string().min(1),
  hice: z.array(z.string().min(1)).min(1),
  aprendi: z.array(z.string().min(1)).min(1),
  mejore: z.array(z.string().min(1)).min(1),
  recursos: z.array(recursoSchema).min(1),
})

export const diagnosticoItemSchema = z.object({
  afirmacion: z.string().min(1),
  corto: z.string().min(1),
  julio: z.number().int().min(1).max(5),
  hoy: z.number().int().min(1).max(5),
  cambio: z.string().min(1),
})

export const aspectoSchema = z.object({
  aspecto: z.string().min(1),
  inicio: z.string().min(1),
  ahora: z.string().min(1),
  evidencia: z.string().min(1),
})

export const semanaSchema = z.object({
  semana: z.number().int().min(1).max(20),
  tema: z.string().min(1),
  portada: z.string().startsWith("/"),
})

export const reflexionSchema = z.object({
  titulo: z.string().min(1),
  parrafos: z.array(z.string().min(1)).min(1),
})

export type Recurso = z.infer<typeof recursoSchema>
export type Evidencia = z.infer<typeof evidenciaSchema>
export type DiagnosticoItem = z.infer<typeof diagnosticoItemSchema>
export type Aspecto = z.infer<typeof aspectoSchema>
export type Semana = z.infer<typeof semanaSchema>
export type Reflexion = z.infer<typeof reflexionSchema>

/** Convierte un enlace /view de Drive en el reproductor incrustable /preview. */
export function drivePreview(url: string) {
  return url.replace(/\/view$/, "/preview")
}
