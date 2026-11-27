"use client"

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { modelMetrics } from "@/lib/portfolio"

const chartConfig = {
  value: { label: "Score", color: "var(--primary)" },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Model Performance</CardTitle>
        <CardDescription>
          Headline validation metrics across my projects and Siemens work
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[260px] w-full"
        >
          <BarChart
            data={modelMetrics}
            layout="vertical"
            margin={{ left: 8, right: 36 }}
          >
            <CartesianGrid horizontal={false} />
            <YAxis
              dataKey="model"
              type="category"
              tickLine={false}
              axisLine={false}
              width={150}
            />
            <XAxis type="number" domain={[0, 1]} hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Bar dataKey="value" fill="var(--color-value)" radius={4}>
              <LabelList
                dataKey="value"
                position="right"
                className="fill-foreground"
                fontSize={12}
                formatter={(v: unknown) => Number(v).toFixed(2)}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
