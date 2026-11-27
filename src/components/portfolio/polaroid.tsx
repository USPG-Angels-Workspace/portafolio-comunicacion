import Image from "next/image"
import { cn } from "cn"

/** Foto tipo polaroid con cinta adhesiva y pie escrito a mano. */
export function Polaroid({
  src,
  alt,
  caption,
  rotate = -2,
  className,
  priority,
  objectTop,
  children,
}: {
  src: string
  alt: string
  caption?: string
  rotate?: number
  className?: string
  priority?: boolean
  /** Encuadra desde arriba (para páginas de documentos). */
  objectTop?: boolean
  children?: React.ReactNode
}) {
  return (
    <figure
      style={{ "--r": `${rotate}deg` } as React.CSSProperties}
      className={cn(
        "group/polaroid relative rotate-(--r) rounded-sm bg-[#fffdf8] p-2.5 pb-3 shadow-[0_18px_40px_-18px_rgb(31_26_23/0.45),0_2px_6px_rgb(31_26_23/0.08)] transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.02]",
        className,
      )}
    >
      <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
      <div className="relative aspect-[3/2] overflow-hidden rounded-[2px] bg-paper-deep">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 40vw, 90vw"
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-700 group-hover/polaroid:scale-[1.03]",
            objectTop && "object-top",
          )}
        />
        {children}
      </div>
      {caption && (
        <figcaption className="px-1 pt-2 text-center font-hand text-xl leading-tight text-ink/80">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
