import { z } from "zod"
import {
  aspectoSchema,
  diagnosticoItemSchema,
  reflexionSchema,
  entregaSchema,
  type Aspecto,
  type DiagnosticoItem,
  type Reflexion,
  type Entrega,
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

const entregasData: Entrega[] = [
  { tipo: "pdf", semana: 1, titulo: "Análisis de «Zombies en las aulas»", descripcion: "Hallazgos sobre comunicación efectiva en la charla de Juli Garbulsky.", imagen: "/entregas/img/s01-analisis-charla.webp", archivo: "/entregas/s01-analisis-charla.pdf" },
  { tipo: "pdf", semana: 2, titulo: "Los seis elementos de la comunicación", descripcion: "Reflexión escrita sobre una situación real de mi trabajo programando.", imagen: "/entregas/img/s02-elementos-comunicacion.webp", archivo: "/entregas/s02-elementos-comunicacion.pdf" },
  { tipo: "pdf", semana: 3, titulo: "Esquema IDEA del discurso académico", descripcion: "El impacto del desarrollo de software en la vida cotidiana.", imagen: "/entregas/img/s03-esquema-idea.webp", archivo: "/entregas/s03-esquema-idea.pdf", evidencia: 1 },
  { tipo: "pdf", semana: 3, titulo: "Guía de observación y análisis", descripcion: "Radiografía con el método IDEA de la charla de Jason Calderón.", imagen: "/entregas/img/s03-guia-observacion.webp", archivo: "/entregas/s03-guia-observacion.pdf" },
  { tipo: "video", semana: 3, titulo: "Mi primer discurso grabado", descripcion: "El impacto del desarrollo de software en la vida cotidiana.", imagen: "/posters/s03.webp", video: "https://drive.google.com/file/d/1MhwqloUX3rYmzmu6b4SkDTxZ_NqBeNxz/view", evidencia: 1 },
  { tipo: "pdf", semana: 4, titulo: "Caso práctico profesional", descripcion: "Adaptar un mismo tema a tres audiencias distintas.", imagen: "/entregas/img/s04-caso-practico.webp", archivo: "/entregas/s04-caso-practico.pdf" },
  { tipo: "pdf", semana: 4, titulo: "Cazadores de discursos: plural", descripcion: "Una reunión de equipo en mi trabajo como discurso plural.", imagen: "/entregas/img/s04-discurso-plural.webp", archivo: "/entregas/s04-discurso-plural.pdf" },
  { tipo: "pdf", semana: 4, titulo: "Cazadores de discursos: singular", descripcion: "Un video de divulgación de viajes como discurso singular.", imagen: "/entregas/img/s04-discurso-singular.webp", archivo: "/entregas/s04-discurso-singular.pdf" },
  { tipo: "pdf", semana: 5, titulo: "Mapa del discurso expositivo", descripcion: "¿Qué es una base de datos y para qué sirve en una aplicación?", imagen: "/entregas/img/s05-mapa-expositivo.webp", archivo: "/entregas/s05-mapa-expositivo.pdf" },
  { tipo: "pdf", semana: 6, titulo: "Planificación del microdiscurso", descripcion: "¿Qué es la computación en la nube y para qué sirve?", imagen: "/entregas/img/s06-planificacion-nube.webp", archivo: "/entregas/s06-planificacion-nube.pdf", evidencia: 2 },
  { tipo: "video", semana: 6, titulo: "Microdiscurso: la nube", descripcion: "Explicar un tema técnico a quien no es técnico.", imagen: "/posters/s06.webp", video: "https://drive.google.com/file/d/1h-kD0eVA8Pii1MnU9GWL852_DS2SmjbZ/view", evidencia: 2 },
  { tipo: "pdf", semana: 7, titulo: "Radiografía de un argumento", descripcion: "¿Debe declararse el uso de IA en los trabajos universitarios?", imagen: "/entregas/img/s07-mapa-argumentativo.webp", archivo: "/entregas/s07-mapa-argumentativo.pdf", evidencia: 3 },
  { tipo: "pdf", semana: 7, titulo: "Mini investigación", descripcion: "La importancia de las pruebas de seguridad en el desarrollo de software.", imagen: "/entregas/img/s07-mini-investigacion.webp", archivo: "/entregas/s07-mini-investigacion.pdf" },
  { tipo: "imagen", semana: 7, titulo: "Mapa de argumento", descripcion: "Tesis, razón, evidencia, contraargumento, respuesta y cierre.", imagen: "/entregas/img/s07-mapa-de-argumento.webp" },
  { tipo: "audio", semana: 7, titulo: "Resumen en audio de mi fuente", descripcion: "Postura, evidencia y objeción sobre pruebas de seguridad en software.", imagen: "/entregas/img/s07-mapa-de-argumento.webp", audio: "/entregas/s07-resumen-audio.m4a", autoria: "Resumen generado con NotebookLM a partir de mi fuente, como pedía la consigna del ejercicio. No es mi voz." },
  { tipo: "video", semana: 7, titulo: "Convénceme en 75 segundos", descripcion: "Declarar el uso de IA en los trabajos universitarios.", imagen: "/posters/s07.webp", video: "https://drive.google.com/file/d/1AGwMmfXZr2mvNyxFWH9n-MDR0N4Hk8Mi/view", evidencia: 3 },
  { tipo: "pdf", semana: 8, titulo: "Guion de entrevista", descripcion: "Preguntas abiertas y repreguntas para entrevistar a una diseñadora gráfica.", imagen: "/entregas/img/s08-guion-entrevista.webp", archivo: "/entregas/s08-guion-entrevista.pdf" },
  { tipo: "video", semana: 8, titulo: "La entrevista cobra vida", descripcion: "Mini entrevista a una diseñadora gráfica con mis preguntas y repreguntas.", imagen: "/posters/s08.webp", video: "https://drive.google.com/file/d/1uFqbilfdOg9QSFhLnoWXrCHyLSfqgZcU/view" },
  { tipo: "pdf", semana: 9, titulo: "Mi plan de seguridad al hablar", descripcion: "Mapa 1–3–1 y estrategias para controlar los nervios.", imagen: "/entregas/img/s09-plan-seguridad.webp", archivo: "/entregas/s09-plan-seguridad.pdf", evidencia: 4 },
  { tipo: "presentacion", semana: 10, titulo: "Diapositivas que dejan hablar", descripcion: "Misión visual en Canva: análisis y rediseño de apoyos visuales.", imagen: "/entregas/canva/s10-1.webp", diapositivas: [1, 2, 3, 4, 5, 6].map((n) => `/entregas/canva/s10-${n}.webp`) },
  { tipo: "pdf", semana: 11, titulo: "Video con misión: mira para detectar", descripcion: "Vicios del lenguaje oral: «vistes», «habemos» y el dequeísmo.", imagen: "/entregas/img/s11-video-con-mision.webp", archivo: "/entregas/s11-video-con-mision.pdf" },
  { tipo: "pdf", semana: 13, titulo: "Micropitch: persuade, escucha y responde", descripcion: "Propuesta de pausas breves y respuesta a objeciones.", imagen: "/entregas/img/s13-micropitch.webp", archivo: "/entregas/s13-micropitch.pdf", evidencia: 5 },
  { tipo: "video", semana: 13, titulo: "Micropitch en video", descripcion: "Persuadir, escuchar la objeción y responder.", imagen: "/posters/s13.webp", video: "https://drive.google.com/file/d/13MrUzimXbBKzGB2KZcI7dJbLLERvNegW/view", evidencia: 5 },
]
export const entregas = entregaSchema.array().parse(entregasData)
