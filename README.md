# Portafolio virtual · Comunicación Oral

**🌐 https://portafolio-comunicacion.kaled.dev**

Portafolio del curso de Comunicación Oral (USPG, Sección D, 2do semestre 2026). Reúne la presentación, el punto de partida (diagnóstico inicial), cinco evidencias con sus videos y documentos, la comparación antes/después y la reflexión final.

## Stack

- **Next.js 16** (App Router, páginas 100 % estáticas) + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (Base UI)
- **Zod**: valida todo el contenido del portafolio en el build
- **Motion** (animaciones), **Lenis** (scroll suave), **Recharts** (gráfico radar), **Embla** (carrusel)
- Tipografías: Fraunces, Geist y Caveat
- Despliegue: **Cloudflare Workers** con **@opennextjs/cloudflare**

## Estructura

```
src/
├── app/                      # página principal y /evidencias/[slug]
├── components/portfolio/     # secciones (hero, línea de tiempo, antes y después…)
├── components/ui/            # componentes de shadcn/ui
├── content/                  # texto del portafolio (evidencias, diagnóstico, reflexión)
└── lib/schemas.ts            # esquemas de Zod
public/
├── portadas/                 # portadas semanales (WebP)
├── posters/                  # fotogramas de los videos
└── docs/                     # portafolio en PDF
```

Para cambiar textos o enlaces, edita `src/content/`. Si algo no cumple el esquema, el build falla.

## Comandos

```bash
pnpm install
pnpm dev          # desarrollo en http://localhost:3000
pnpm build        # build de Next.js
pnpm preview      # build para Workers + vista previa local con workerd
pnpm run deploy   # build y despliegue a Cloudflare (requiere `pnpm wrangler login`)
```

El dominio `portafolio-comunicacion.kaled.dev` está declarado en `wrangler.jsonc` como *custom domain*; Cloudflare crea el DNS y el certificado al desplegar.
