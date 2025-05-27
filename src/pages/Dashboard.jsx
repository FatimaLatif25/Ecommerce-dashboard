import { Dropdown } from "primereact/dropdown"
import { useState } from "react"
import { Chart } from "primereact/chart"
import Card from "../components/Dashboard/DashboardCards"
import { Button } from "primereact/button"
import {
  chartDataMap,
  chartLabels,
  salesTargetChart,
} from "../constant/DashboardCharts"

function Dashboard() {
  const [selectedDuration, setSelectedDuration] = useState(null)
  const [selectSalesDuration, setSalesDuration] = useState(null)
  const [selectedCard, setSelectedCard] = useState(null)

  const durations = [
    { name: "Monthly", value: "monthly" },
    { name: "Weekly", value: "weekly" },
    { name: "Annually", value: "annually" },
  ]

  //ChartData for profit, order and inpression
  const labels = chartLabels[selectedDuration] || {}

  const currentStats = chartDataMap[selectedDuration] || {
    profit: [],
    orders: [],
    impressions: [],
  }
  const totalProfit = currentStats.profit.reduce((acc, value) => acc + value, 0)
  const totalOrder = currentStats.orders.reduce((acc, value) => acc + value, 0)
  const totalImpression = currentStats.impressions.reduce(
    (acc, value) => acc + value,
    0
  )

  const colorMap = {
    profit: "#4bc0c0",
    orders: "#36a2eb",
    impressions: "#ff6384",
  }

  const getChartData = () => {
    if (!selectedCard) return null

    return {
      labels,
      datasets: [
        {
          label: selectedCard.charAt(0).toUpperCase() + selectedCard.slice(1),
          data: currentStats[selectedCard],
          fill: false,
          borderColor: colorMap[selectedCard],
          tension: 0.4,
        },
      ],
    }
  }

  //For Sale Target Graph
  const currentData = salesTargetChart[selectSalesDuration] || {
    current: 0,
    target: 1,
  }
  console.log("correntData", currentData.current)
  const percentage = (currentData.current / currentData.target) * 100
  const remaining = 100 - percentage

  const getSalesTargetData = () => {
    return {
      labels: ["completed, remaining"],
      datasets: [
        {
          data: [percentage.toFixed(2), remaining.toFixed(2)],
          backgroundColor: ["#3b82f6", "#e5e7eb"],
          borderWidth: 1,
        },
      ],
    }
  }

  return (
    <div className="flex flex-col lg:flex-row justify-between gap-4 w-full p-4 overflow-hidden">
      <div className="bg-white p-8 rounded-lg w-full lg:w-2/3">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">OverView</h1>
          <Dropdown
            value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.value)}
            options={durations}
            optionLabel="name"
            placeholder="Select duration"
            pt={{
              root: {
                className:
                  "!bg-gray-200 !text-gray-700 !border border-none !font-bold",
              },
            }}
          />
        </div>
        <div className="flex flex-wrap gap-4 mb-6 mt-4">
          <Card
            title="Total Profit"
            value={`$${totalProfit}`}
            onClick={() => setSelectedCard("profit")}
          />
          <Card
            title="Total Orders"
            value={totalOrder}
            onClick={() => setSelectedCard("orders")}
          />
          <Card
            title="Impressions"
            value={`${totalImpression}M`}
            onClick={() => setSelectedCard("impressions")}
          />
        </div>
        {selectedCard && (
          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-lg font-semibold mb-4 capitalize">
              {selectedCard} Graph
            </h2>
            <Chart key={selectedCard} type="line" data={getChartData()} />
          </div>
        )}
      </div>

      <div className="w-full lg:w-1/3 flex flex-col gap-4">
        <div className="bg-white p-8 rounded-lg ">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Sales target</h1>
            {console.log("Sales Duration", selectSalesDuration)}
            <Dropdown
              value={selectSalesDuration}
              onChange={(e) => setSalesDuration(e.value)}
              options={durations}
              optionLabel="name"
              placeholder="Select duration"
              pt={{
                root: {
                  className:
                    "!bg-gray-200 !text-gray-700 !border border-none !font-bold",
                },
              }}
            />
          </div>
          <div className="flex item-center justify-between mt-8">
            <div className="flex flex-col items-center justify-center">
              <p className="text-lg text-gray-700 font-bold">
                {(currentData.current / 1000).toFixed(1)}K /{" "}
                {(currentData.target / 1000).toFixed(1)}K Units
              </p>
              <p className="text-lg text-gray-500 mt-1">Made this year</p>
            </div>
            <div className="relative w-24 h-24">
              <Chart
                type="doughnut"
                data={getSalesTargetData()}
                style={{ width: "100%", height: "100%" }}
                options={{
                  cutout: "75%",
                  plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false },
                  },
                  maintainAspectRatio: false,
                }}
              />
              <div className="absolute font-bold text-sm top-8 right-7">{`${percentage.toFixed(
                2
              )} %`}</div>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-lg ">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Top Products</h1>
            <Button
              label="View all"
              type="button"
              pt={{
                root: {
                  className:
                    "!bg-white-400 !border border-gray-400 text-gray-400 text-base text-center font-semibold px-4 py-2 rounded-md hover:border-blue-400 hover:text-blue-400",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
