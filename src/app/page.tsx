import OverviewCards from "./components/OverviewCards"
import ChartSection from "./components/ChartSection"
import DataTableSection from "./components/DataTableSection"
import FilterBar from "./components/FilterBar"

export default function DashboardPage() {
  return (
    <main className="p-6 bg-background min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-extrabold">ADmyBRAND Insights</h1>
        <FilterBar />
      </div>
      <OverviewCards />
      <ChartSection />
      <DataTableSection />
    </main>
  )
}
