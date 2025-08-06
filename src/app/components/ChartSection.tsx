"use client"

import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts'

const data = [
  { date: "Jul", revenue: 26000, users: 720, conversions: 150 },
  { date: "Aug", revenue: 31000, users: 1020, conversions: 210 },
  { date: "Sep", revenue: 45000, users: 2000, conversions: 400 },
  { date: "Oct", revenue: 27000, users: 1012, conversions: 250 },
  { date: "Nov", revenue: 36000, users: 1677, conversions: 370 },
]
const pieData = [
  { name: "Organic", value: 340 }, { name: "Referral", value: 120 }, { name: "Paid", value: 95 }
]

const pieColors = ["#2563eb", "#22c55e", "#fbbf24"]

export default function ChartSection() {
  return (
    <section className="grid md:grid-cols-3 gap-6 mb-8">
      <div className="bg-card rounded-lg p-4">
        <h3 className="font-semibold mb-2">Revenue Over Time</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-card rounded-lg p-4">
        <h3 className="font-semibold mb-2">User Growth</h3>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="users" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-card rounded-lg p-4">
        <h3 className="font-semibold mb-2">Channel Split</h3>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie dataKey="value" data={pieData} cx="50%" cy="50%" outerRadius={60} label>
              {pieData.map((_, i) => (<Cell key={`cell-${i}`} fill={pieColors[i]} />))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
