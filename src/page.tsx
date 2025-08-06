import OverviewCards from "./app/components/OverviewCards"
import ChartSection from "./app/components/ChartSection"
import DataTableSection from "./app/components/DataTableSection"
import FilterBar from "./app/components/FilterBar"
import ThemeToggle from "./app/components/ThemeToggle"

export default function DashboardPage() {
  return (
    <main className="p-6 bg-background min-h-screen">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-extrabold">ADmyBRAND Insights</h1>
        <div className="flex gap-3">
          <FilterBar />
          <ThemeToggle />
        </div>
      </div>
      <OverviewCards />
      <ChartSection />
      <DataTableSection />
    </main>
  )
}
