import type { Metadata, Viewport } from "next"
import { Caveat, Fraunces, Geist, Geist_Mono } from "next/font/google"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SmoothScroll } from "@/components/smooth-scroll"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
})
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-comunicacion.kaled.dev"),
  title: {
    default: "Angel Rodríguez · Portafolio de Comunicación Oral",
    template: "%s · Portafolio de Comunicación Oral",
  },
  description:
    "Mi recorrido en el curso de Comunicación Oral (USPG, Sección D, 2026): evidencias, diagnóstico antes y después, y reflexión final.",
  openGraph: {
    title: "Angel Rodríguez · Portafolio de Comunicación Oral",
    description: "De mi primer video a argumentar y responder objeciones frente a una cámara.",
    locale: "es_GT",
    type: "website",
  },
}

export const viewport: Viewport = { themeColor: "#f7f1e6" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="grain min-h-full flex flex-col">
        <SmoothScroll />
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  )
}
