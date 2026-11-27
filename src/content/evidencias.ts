import { evidenciaSchema, type Evidencia } from "@/lib/schemas"

const data: Evidencia[] = [
  {
    slug: "primer-discurso-grabado",
    numero: 1,
    semana: 3,
    titulo: "Mi primer discurso grabado",
    actividad: "Actividad de consolidación · Parte II",
    imagen: "/entregas/img/s03-esquema-idea.webp",
    poster: "/posters/s03.webp",
    habilidad: "Estructura",
    hice: [
      "La primera vez que me grabé hablando fue en la actividad de consolidación de la Semana 3. El tema era el impacto del software en la vida cotidiana. Antes de grabar armé un esquema con el método IDEA: una idea principal, tres argumentos (el trabajo, la comunicación y los servicios esenciales) y un ejemplo para cada uno, como WhatsApp, la banca móvil y Waze. Al final cerré con una llamada a la acción.",
    ],
    aprendi: [
      "De esta actividad me quedó algo que después usé en casi todo el curso: si la idea principal no cabe en una oración, el discurso se cae, y cada argumento necesita un ejemplo que la audiencia reconozca.",
    ],
    mejore: [
      "Al volver a ver el video, mi voz suena relativamente segura, pero usaba bastantes muletillas. Ese es mi punto de partida.",
    ],
    recursos: [
      { tipo: "pdf", etiqueta: "Esquema", url: "https://drive.google.com/file/d/1BuRo_w4HKj9TjgptiZylo3OL-ze5pZjG/view" },
      { tipo: "video", etiqueta: "Video", url: "https://drive.google.com/file/d/1MhwqloUX3rYmzmu6b4SkDTxZ_NqBeNxz/view" },
    ],
  },
  {
    slug: "explicar-la-nube",
    numero: 2,
    semana: 6,
    titulo: "Explicar la nube a alguien que no es técnico",
    actividad: "Evaluación Parcial I",
    imagen: "/entregas/img/s06-planificacion-nube.webp",
    poster: "/posters/s06.webp",
    habilidad: "Claridad",
    hice: [
      "Para el primer parcial preparé y grabé un microdiscurso sobre qué es la computación en la nube. El reto no era el tema, que conozco por mi carrera, sino explicarlo a alguien que no estudia sistemas. Lo organicé en una introducción, dos ideas, un ejemplo cotidiano (un documento guardado en Google Drive) y una conclusión.",
    ],
    aprendi: [
      "Aprendí que explicar no es repetir definiciones. Funciona mejor partir de algo que la otra persona ya hace y desde ahí traducir los términos técnicos.",
    ],
    mejore: [
      "Comparado con el video de la Semana 3, sentí que hablé con más seguridad y con más fluidez.",
    ],
    recursos: [
      { tipo: "pdf", etiqueta: "Planificación", url: "https://drive.google.com/file/d/1z-CPJjFF2vRqWWMXKpxi06yFRun0Qw1z/view" },
      { tipo: "video", etiqueta: "Video", url: "https://drive.google.com/file/d/1h-kD0eVA8Pii1MnU9GWL852_DS2SmjbZ/view" },
    ],
  },
  {
    slug: "de-opinar-a-argumentar",
    numero: 3,
    semana: 7,
    titulo: "De opinar a argumentar",
    actividad: "Radiografía de un argumento · Convénceme en 75 segundos",
    imagen: "/entregas/img/s07-mapa-argumentativo.webp",
    poster: "/posters/s07.webp",
    habilidad: "Argumentación",
    hice: [
      "En la Semana 7 tuve que defender una postura: que las universidades deberían pedir a los estudiantes que declaren cuándo usan inteligencia artificial en sus trabajos. Primero hice un mapa argumentativo con dos fuentes (UNESCO, 2023, y la Biblioteca de la Universidad de Sevilla, 2026), pensé qué me respondería alguien que no estuviera de acuerdo y preparé mi respuesta. Después lo convertí en un video de unos 75 segundos.",
    ],
    aprendi: [
      "Fue la primera vez que noté la diferencia entre opinar y argumentar. Una opinión se vuelve argumento cuando tiene una razón, algo que la respalde y una respuesta para quien piensa distinto. También entendí que refutar no es atacar a la otra persona.",
    ],
    mejore: [
      "Pasar del mapa escrito al video no me costó mucho: como tenía la idea clara, me resultó fácil explicarla. Eso me confirmó que preparar bien el argumento facilita hablar.",
    ],
    recursos: [
      { tipo: "pdf", etiqueta: "Mapa argumentativo", url: "https://drive.google.com/file/d/11Fv5DgyhXcUb3_MWeFpqJxJcERzcEYOr/view" },
      { tipo: "video", etiqueta: "Video", url: "https://drive.google.com/file/d/1AGwMmfXZr2mvNyxFWH9n-MDR0N4Hk8Mi/view" },
    ],
  },
  {
    slug: "hablar-con-seguridad",
    numero: 4,
    semana: 9,
    titulo: "Prepararme para hablar con seguridad",
    actividad: "Tarea 9.1 · Mi plan de seguridad al hablar",
    imagen: "/entregas/img/s09-plan-seguridad.webp",
    habilidad: "Seguridad",
    hice: [
      "En la Semana 9 preparé un plan para hablar sobre la ciberseguridad como responsabilidad del profesional de sistemas. En lugar de escribir todo el discurso, usé un mapa 1–3–1: una idea central, tres puntos de apoyo y un cierre. Además anoté estrategias concretas para controlar los nervios: hacer una pausa después de cada idea, repartir la mirada, mantener los pies estables y tener un plan por si me quedaba en blanco.",
    ],
    aprendi: [
      "Me di cuenta de que la seguridad al hablar no depende solo de la personalidad, también se prepara. Con un mapa en lugar de un guion completo puedo hablar con más naturalidad y, si me equivoco, sé por dónde retomar.",
    ],
    mejore: [
      "Hoy la estrategia que más uso es ensayar antes de presentar, porque me da seguridad. Si me quedo en blanco, recurro a un escrito con palabras clave que me refrescan la memoria.",
    ],
    recursos: [
      { tipo: "pdf", etiqueta: "Plan de preparación", url: "https://drive.google.com/file/d/1Fef4kR5gbz2WIr1wNdsZ6TWbTBn1A13m/view" },
    ],
  },
  {
    slug: "persuadir-y-responder-objeciones",
    numero: 5,
    semana: 13,
    titulo: "Persuadir y responder objeciones",
    actividad: "Evaluación Parcial II · Persuade, escucha y responde",
    imagen: "/entregas/img/s13-micropitch.webp",
    poster: "/posters/s13.webp",
    habilidad: "Persuasión",
    hice: [
      "En el segundo parcial propuse a mis compañeros tomar una pausa de cinco minutos en las sesiones de estudio de más de hora y media. Antes de grabar pensé en tres objeciones que podían ponerme y preparé una respuesta para la más fuerte, «nos quita tiempo», con una pregunta y una solución concreta. Todo tenía que caber en menos de un minuto.",
    ],
    aprendi: [
      "Lo que aprendí es que persuadir no es repetir mi idea más fuerte, sino tomar en cuenta lo que le preocupa a la audiencia. Escuchar la objeción primero hizo que la propuesta sonara más creíble.",
    ],
    mejore: [
      "Este es mi video más reciente, así que me sirve para compararme con el de la Semana 3. Comparado con el de la Semana 3, en este video hablo con más seguridad y fluidez, y uso menos muletillas.",
    ],
    recursos: [
      { tipo: "pdf", etiqueta: "Planificación", url: "https://drive.google.com/file/d/1tYTgQL4D-m-RuXcLleyhNDSWdgi7f7JY/view" },
      { tipo: "video", etiqueta: "Video", url: "https://drive.google.com/file/d/13MrUzimXbBKzGB2KZcI7dJbLLERvNegW/view" },
    ],
  },
]

export const evidencias = evidenciaSchema.array().min(4).max(6).parse(data)

export function getEvidencia(slug: string) {
  return evidencias.find((e) => e.slug === slug)
}

export function videoDe(e: Evidencia) {
  return e.recursos.find((r) => r.tipo === "video")
}
