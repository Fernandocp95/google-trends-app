"use client"

import { useMemo, memo } from "react"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const generateMockData = (interest: number) => {
  const data = []
  let currentValue = interest - 20
  for (let i = 0; i < 7; i++) {
    data.push({
      day: `Día ${i + 1}`,
      value: currentValue,
    })
    // Add some random noise and generally trend upwards
    currentValue = Math.min(100, Math.max(0, currentValue + (Math.random() * 20 - 5)))
  }
  // Ensure the last point reflects the current interest level
  data[data.length - 1].value = interest
  return data
}

interface TrendChartProps {
  interest: number
  color?: string
}

// ⚡ Bolt: Wrapped TrendChart in React.memo to prevent unnecessary re-renders when parent
// (TrendingTopics) re-renders frequently, e.g., during AI streaming (useCompletion).
// This avoids expensive Recharts re-renders.
export const TrendChart = memo(function TrendChart({ interest, color = "hsl(var(--primary))" }: TrendChartProps) {
  // ⚡ Bolt: Memoized the generated data to prevent re-creating random data points on every render.
  // This stops the chart from "wiggling" during parent re-renders and saves computation.
  const data = useMemo(() => generateMockData(interest), [interest])

  return (
    <div className="h-[60px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="rounded-lg border bg-background p-2 shadow-sm">
                    <div className="flex flex-col">
                      <span className="text-[0.70rem] uppercase text-muted-foreground">
                        {payload[0].payload.day}
                      </span>
                      <span className="font-bold text-muted-foreground">
                        Interés: {Math.round(payload[0].value as number)}
                      </span>
                    </div>
                  </div>
                )
              }
              return null
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
})
