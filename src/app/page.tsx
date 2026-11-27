import { BeforeAfter } from "@/components/portfolio/before-after"
import { Hero } from "@/components/portfolio/hero"
import { Reflection } from "@/components/portfolio/reflection"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"
import { StartingPoint } from "@/components/portfolio/starting-point"
import { Timeline } from "@/components/portfolio/timeline"
import { DeliveriesGallery } from "@/components/portfolio/deliveries-gallery"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StartingPoint />
        <Timeline />
        <BeforeAfter />
        <Reflection />
        <DeliveriesGallery />
      </main>
      <SiteFooter />
    </>
  )
}
