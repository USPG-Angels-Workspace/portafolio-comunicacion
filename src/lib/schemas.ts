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
  /** Imagen de mi propia entrega (página del PDF). */
  imagen: z.string().startsWith("/entregas/"),
  /** Fotograma de mi video, si la evidencia tiene video. */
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

/** Un trabajo que entregué en el curso (solo material hecho por mí). */
export const entregaSchema = z.discriminatedUnion("tipo", [
  z.object({
    tipo: z.literal("pdf"),
    semana: z.number().int().min(1).max(20),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    imagen: z.string().startsWith("/entregas/img/"),
    archivo: z.string().regex(/^\/entregas\/[\w-]+\.pdf$/),
    evidencia: z.number().int().min(1).max(6).optional(),
  }),
  z.object({
    tipo: z.literal("imagen"),
    semana: z.number().int().min(1).max(20),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    imagen: z.string().startsWith("/entregas/img/"),
    evidencia: z.number().int().min(1).max(6).optional(),
  }),
  z.object({
    tipo: z.literal("video"),
    semana: z.number().int().min(1).max(20),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    imagen: z.string().startsWith("/posters/"),
    video: driveUrl,
    evidencia: z.number().int().min(1).max(6).optional(),
  }),
  z.object({
    tipo: z.literal("audio"),
    semana: z.number().int().min(1).max(20),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    imagen: z.string().startsWith("/entregas/"),
    audio: z.string().regex(/^\/entregas\/[\w-]+\.(m4a|mp3)$/),
    /** Aclara quién o qué produjo el audio. */
    autoria: z.string().min(1),
    evidencia: z.number().int().min(1).max(6).optional(),
  }),
  z.object({
    tipo: z.literal("presentacion"),
    semana: z.number().int().min(1).max(20),
    titulo: z.string().min(1),
    descripcion: z.string().min(1),
    imagen: z.string().startsWith("/entregas/"),
    diapositivas: z.array(z.string().startsWith("/entregas/")).min(1),
    evidencia: z.number().int().min(1).max(6).optional(),
  }),
])

export const reflexionSchema = z.object({
  titulo: z.string().min(1),
  parrafos: z.array(z.string().min(1)).min(1),
})

export type Recurso = z.infer<typeof recursoSchema>
export type Evidencia = z.infer<typeof evidenciaSchema>
export type DiagnosticoItem = z.infer<typeof diagnosticoItemSchema>
export type Aspecto = z.infer<typeof aspectoSchema>
export type Entrega = z.infer<typeof entregaSchema>
export type Reflexion = z.infer<typeof reflexionSchema>

/** Convierte un enlace /view de Drive en el reproductor incrustable /preview. */
export function drivePreview(url: string) {
  return url.replace(/\/view$/, "/preview")
}
