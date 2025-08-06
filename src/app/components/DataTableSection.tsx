"use client"

import React, { useEffect, useState } from "react"
import { Card } from "../components/ui/card"
import Skeleton from "react-loading-skeleton"
import Papa from "papaparse"
import jsPDF from "jspdf"

type Row = {
  id: number;
  name: string;
  clicks: number;
  impressions: number;
  conversions: number;
  date: string;
};

const mockRows: Row[] = Array.from({ length: 30 }).map((_, i) => ({
  id: i + 1,
  name: `Campaign ${String.fromCharCode(65 + (i % 5))}`,
  clicks: Math.floor(Math.random() * 2000),
  impressions: Math.floor(Math.random() * 8000),
  conversions: Math.floor(Math.random() * 200),
  date: `2025-08-${String(i + 1).padStart(2, '0')}`,
}))

const columns: { Header: string; accessor: keyof Row }[] = [
  { Header: 'Campaign Name', accessor: 'name' },
  { Header: 'Clicks', accessor: 'clicks' },
  { Header: 'Impressions', accessor: 'impressions' },
  { Header: 'Conversions', accessor: 'conversions' },
  { Header: 'Date', accessor: 'date' },
]

function exportCSV(data: Row[]) {
  const csv = Papa.unparse(data)
  const blob = new Blob([csv], { type: "text/csv" })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "admybrand_data.csv"
  a.click()
}

function exportPDF(data: Row[]) {
  const doc = new jsPDF()
  data.forEach((row, i) => doc.text(JSON.stringify(row), 10, 10 + 8 * i))
  doc.save("admybrand_data.pdf")
}

export default function DataTableSection() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { setTimeout(() => setLoading(false), 1200) }, [])
  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold">Campaign Data</h3>
        <div className="flex gap-2">
          <button className="btn" onClick={() => exportCSV(mockRows)}>Export CSV</button>
          <button className="btn" onClick={() => exportPDF(mockRows)}>Export PDF</button>
        </div>
      </div>
      {loading ? (
        <Skeleton height={40} count={10} />
      ) : (
        <table className="min-w-full divide-y divide-muted-foreground">
          <thead>
            <tr>
              {columns.map(col => (<th key={col.accessor} className="px-2 py-2 text-left">{col.Header}</th>))}
            </tr>
          </thead>
          <tbody>
            {mockRows.map(row => (
              <tr key={row.id} className="odd:bg-accent hover:bg-muted">
                {columns.map(col => (<td key={col.accessor} className="px-2 py-2">{row[col.accessor]}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  )
}
