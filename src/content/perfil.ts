import { z } from "zod"
import {
  aspectoSchema,
  diagnosticoItemSchema,
  reflexionSchema,
  semanaSchema,
  type Aspecto,
  type DiagnosticoItem,
  type Reflexion,
  type Semana,
} from "@/lib/schemas"

export const perfil = z
  .object({
    nombre: z.string(),
    nombreCorto: z.string(),
    carne: z.string(),
    carrera: z.string(),
    universidad: z.string(),
    curso: z.string(),
    seccion: z.string(),
    docente: z.string(),
    fecha: z.string(),
    analisisS01: z.url(),
  })
  .parse({
    nombre: "Angel Kaled Rodríguez Soc",
    nombreCorto: "Angel Rodríguez",
    carne: "2600100",
    carrera: "Ingeniería en Sistemas",
    universidad: "Universidad San Pablo de Guatemala",
    curso: "Comunicación Oral",
    seccion: "Sección D",
    docente: "M.Sc. Shirley Paredes",
    fecha: "Guatemala, 27 de noviembre de 2026",
    analisisS01: "https://drive.google.com/file/d/1ztec0tdbIWDgEFJxuuZcY0uuFscEl4Kb/view",
  })

export const presentacion = [
  "Me llamo Angel Kaled Rodríguez Soc y estudio Ingeniería en Sistemas en la Universidad San Pablo de Guatemala. Este portafolio reúne lo que hice en el curso de Comunicación Oral, sección D, durante este semestre. Escogí cinco trabajos que, vistos en orden, muestran cómo pasé de mi primer video a poder argumentar y responder objeciones frente a una cámara.",
  "El curso coincidió con un cambio de trabajo: al inicio del semestre empecé en un puesto con mucha más interacción con clientes, a quienes presento proyectos. Por eso lo que practicaba en clase lo aplicaba casi de inmediato.",
]

export const puntoDePartida = {
  parrafos: [
    "El 17 de julio de 2026, en la primera clase, respondí el diagnóstico inicial del curso. Me sentía bastante cómodo hablando frente a un grupo (4 de 5) y sabía escuchar a los demás (4 de 5). Mis puntajes más bajos fueron el contacto visual y la seguridad que transmitía mi voz: me di 2 de 5 en ambos. Organizar mis ideas antes de hablar, expresarlas con claridad y controlar los nervios estaban a medio camino, con 3 de 5.",
    "Escribí que mi mayor fortaleza era tener un buen nivel de vocalización y que mi mayor dificultad era la inseguridad al hablar. Si ese día me hubieran pedido presentar frente a la clase, me habría sentido neutral.",
  ],
  fortaleza: "Buen nivel de vocalización",
  dificultad: "La inseguridad al hablar",
  capsula:
    "Espero que hayas obtenido mejores habilidades de comunicación y hayas logrado tener una mejor seguridad al hablar en público.",
  analisis:
    "El primer trabajo del curso fue analizar la charla «Zombies en las aulas». Ahí me fijé en cómo el orador usaba los gestos, las pausas, la mirada y la estructura. Pude reconocer lo que hacía bien otra persona, pero todavía no lo había intentado yo.",
}

const diagnosticoData: DiagnosticoItem[] = [
  { afirmacion: "Me siento cómodo hablando frente a un grupo", corto: "Comodidad", julio: 4, hoy: 5, cambio: "Presento con seguridad, también ante clientes en mi trabajo." },
  { afirmacion: "Organizo mis ideas antes de hablar", corto: "Organización", julio: 3, hoy: 4, cambio: "Organizo mis ideas y ensayo antes de presentar." },
  { afirmacion: "Mantengo contacto visual cuando me comunico", corto: "Contacto visual", julio: 2, hoy: 4, cambio: "Miro de frente a las personas en lugar de a un punto fijo." },
  { afirmacion: "Mi tono de voz transmite seguridad", corto: "Voz segura", julio: 2, hoy: 5, cambio: "Hablo con más seguridad y fluidez." },
  { afirmacion: "Escucho atentamente cuando otras personas hablan", corto: "Escucha", julio: 4, hoy: 4, cambio: "Se mantiene." },
  { afirmacion: "Puedo expresar mis ideas con claridad", corto: "Claridad", julio: 3, hoy: 4, cambio: "Hago pausas para no saturar de información." },
  { afirmacion: "Controlo mis nervios cuando hablo en público", corto: "Nervios", julio: 3, hoy: 4, cambio: "Mantengo más la calma al presentar." },
  { afirmacion: "Acepto la retroalimentación para mejorar", corto: "Retroalimentación", julio: 5, hoy: 5, cambio: "Se mantiene." },
]
export const diagnostico = diagnosticoItemSchema.array().parse(diagnosticoData)
export const sentimiento = { julio: "Neutral", hoy: "Seguro" }

const aspectosData: Aspecto[] = [
  { aspecto: "Claridad y organización", inicio: "Organizaba y expresaba mis ideas con claridad solo a medias (3 de 5).", ahora: "Organizo mis ideas antes de presentar.", evidencia: "Evidencias 1 y 2" },
  { aspecto: "Voz y ritmo", inicio: "Buena vocalización, pero mi voz no transmitía seguridad (2 de 5) y exponía rápido.", ahora: "Hago pausas para no saturar de información a quien me escucha.", evidencia: "Videos de las evidencias 1 y 5" },
  { aspecto: "Postura y mirada", inicio: "Poco contacto visual (2 de 5).", ahora: "Miro de frente a las personas.", evidencia: "Evidencia 4 y videos 1 y 5" },
  { aspecto: "Seguridad", inicio: "La inseguridad al hablar era mi mayor dificultad; controlaba los nervios a medias (3 de 5).", ahora: "Mantengo más la calma al presentar.", evidencia: "Evidencias 4 y 5" },
  { aspecto: "Argumentación", inicio: "Me costaba defender una idea.", ahora: "Preparo argumentos que sostienen mi idea para poder defenderla.", evidencia: "Evidencias 3 y 5" },
]
export const aspectos = aspectoSchema.array().parse(aspectosData)

export const antesYDespues = {
  intro:
    "Para comparar cómo me comunicaba al inicio y cómo lo hago ahora, revisé las mismas afirmaciones del diagnóstico inicial, me volví a calificar del 1 al 5 y volví a ver mi primer video (Semana 3) y el más reciente (Semana 13).",
  cierre:
    "Los cambios más claros son tres: hablo con más seguridad y fluidez, hago pausas en lugar de exponer rápido y miro a las personas a las que les hablo. Lo que todavía quiero seguir practicando son las muletillas y algunas palabras que acorto al hablar, como decir «tonces» en lugar de «entonces» o «pa que» en lugar de «para que».",
}

const reflexionData: Reflexion[] = [
  {
    titulo: "Mi mayor avance",
    parrafos: [
      "Mi mayor avance fue la seguridad al hablar en público. En julio escribí que mi mayor dificultad era la inseguridad al hablar y que, si tuviera que presentar frente a la clase, me sentiría neutral. Hoy me sentiría seguro. En mi autoevaluación, la seguridad que transmite mi voz pasó de 2 a 5 y el contacto visual de 2 a 4, y también se nota en mis videos: entre el de la Semana 3 y el de la Semana 13 hablo con más fluidez y uso menos muletillas.",
    ],
  },
  {
    titulo: "La actividad que más me ayudó",
    parrafos: [
      "Las actividades que más me ayudaron fueron las que pedían grabar un video. Hablarle a una cámara me resulta más difícil que presentar frente a personas, porque no hay un público con quien establecer contacto ni cuya reacción me guíe. Precisamente por eso, cada grabación me obligó a practicar la seguridad y la fluidez sin apoyarme en la audiencia.",
    ],
  },
  {
    titulo: "Lo que me costó",
    parrafos: [
      "Lo que más me costó fue justamente hablarle a la cámara. Tuve que acostumbrarme a mirar al lente y a mantener la energía de la exposición sin la respuesta de un público.",
    ],
  },
  {
    titulo: "Cómo lo aplicaré",
    parrafos: [
      "Ya lo estoy aplicando en mi trabajo, donde tengo mucha interacción con clientes. A veces son conversaciones difíciles, en las que necesito mantener la calma, y siempre tengo que adaptar la explicación a quien me escucha: no es lo mismo explicar un tema técnico a un ingeniero que a un arquitecto. En mi carrera me servirá para presentar proyectos y defender decisiones técnicas de forma que todos las entiendan por igual.",
    ],
  },
]
export const reflexion = reflexionSchema.array().length(4).parse(reflexionData)

export const proximaExposicion =
  "En mi próxima exposición voy a cuidar mi pronunciación y evitar acortar palabras, como decir «tonces» en lugar de «entonces»."

const semanasData: Semana[] = ([
  { semana: 1, tema: "Introducción al curso" },
  { semana: 2, tema: "Elementos de la comunicación oral" },
  { semana: 3, tema: "Discurso oral académico" },
  { semana: 4, tema: "Tipos de discursos orales" },
  { semana: 5, tema: "Discurso expositivo" },
  { semana: 6, tema: "Evaluación Parcial I" },
  { semana: 7, tema: "Discurso argumentativo y político" },
  { semana: 8, tema: "Diálogo, tertulia, entrevista y debate" },
  { semana: 9, tema: "Planificación del discurso oral" },
  { semana: 10, tema: "Técnicas de apoyo visual y audiovisual" },
  { semana: 11, tema: "Vicios del lenguaje oral y muletillas" },
  { semana: 12, tema: "Comunicación persuasiva y manejo de objeciones" },
  { semana: 13, tema: "Evaluación Parcial II" },
  { semana: 14, tema: "Evaluación crítica del discurso argumentativo" },
  { semana: 15, tema: "Técnicas para hablar en público" },
  { semana: 16, tema: "Discurso académico y científico" },
] as Omit<Semana, "portada">[]).map((s) => ({ ...s, portada: `/portadas/s${String(s.semana).padStart(2, "0")}.webp` }))
export const semanas = semanaSchema.array().parse(semanasData)
