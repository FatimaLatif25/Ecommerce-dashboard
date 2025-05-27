import React from "react"

function DashboardCards({ title, value, onClick }) {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white shadow-md p-6 rounded-lg flex-1 hover:bg-gray-100 transition-all"
    >
      <h3 className="text-gray-600 text-sm font-medium mb-2">{title}</h3>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  )
}

export default DashboardCards
