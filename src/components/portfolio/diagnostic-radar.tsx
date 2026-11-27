"use client"

import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { diagnostico } from "@/content/perfil"

const config = {
  julio: { label: "Julio", color: "var(--salvia)" },
  hoy: { label: "Hoy", color: "var(--terracota)" },
} satisfies ChartConfig

export function DiagnosticRadar() {
  return (
    <ChartContainer config={config} className="mx-auto aspect-square w-full max-w-[30rem]">
      <RadarChart data={diagnostico} outerRadius="64%">
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis dataKey="corto" tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
        <PolarRadiusAxis domain={[0, 5]} tickCount={6} tick={false} axisLine={false} />
        <Radar
          dataKey="julio"
          stroke="var(--color-julio)"
          fill="var(--color-julio)"
          fillOpacity={0.18}
          strokeDasharray="5 4"
          strokeWidth={2}
          animationDuration={1200}
        />
        <Radar
          dataKey="hoy"
          stroke="var(--color-hoy)"
          fill="var(--color-hoy)"
          fillOpacity={0.22}
          strokeWidth={2.5}
          dot={{ r: 3, fillOpacity: 1 }}
          animationBegin={400}
          animationDuration={1400}
        />
      </RadarChart>
    </ChartContainer>
  )
}
