"use client"

import { Card } from "../components/ui/card"
import Skeleton from "react-loading-skeleton"
import { useEffect, useState } from "react"

const metrics = [
  { label: "Revenue", value: 128430, color: "bg-green-500", icon: "💰" },
  { label: "Users", value: 3445, color: "bg-blue-500", icon: "👥" },
  { label: "Conversions", value: 612, color: "bg-yellow-500", icon: "🎯" },
  { label: "Growth %", value: 15.9, color: "bg-purple-500", icon: "📈" },
]

// rest of your component code ...


export default function OverviewCards() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { setTimeout(() => setLoading(false), 1200) }, [])
  return (
    <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      {metrics.map((m, i) => (
        <Card key={i} className="flex items-center gap-4 p-6 hover:shadow-lg transition-shadow">
          <span className={`text-3xl rounded-full p-3 ${m.color}`}>{m.icon}</span>
          <div>
            <div className="text-lg font-medium">{m.label}</div>
            <div className="text-2xl font-bold">{loading ? <Skeleton width={60} /> : m.value.toLocaleString()}</div>
          </div>
        </Card>
      ))}
    </section>
  )
}
