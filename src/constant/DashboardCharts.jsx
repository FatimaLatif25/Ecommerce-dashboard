export const chartDataMap = {
  monthly: {
    profit: [1200, 1400, 1300, 1600],
    orders: [45, 50, 40, 55],
    impressions: [3.1, 3.2, 3.7, 3.9],
  },
  weekly: {
    profit: [200, 250, 300, 400],
    orders: [10, 12, 9, 14],
    impressions: [4.7, 5.7, 2.5, 4.4],
  },
  annually: {
    profit: [4000, 4200, 4500, 4600],
    orders: [160, 170, 180, 190],
    impressions: [2.6, 4.6, 6.8, 8.8],
  },
}

export const chartLabels = {
  monthly: ["Week 1", "Week 2", "Week 3", "Week 4"],
  weekly: ["Mon", "Tue", "Wed", "Thu"],
  annually: ["Q1", "Q2", "Q3", "Q4"],
}

export const salesTargetChart = {
  weekly: {
    current: 3800,
    target: 5000,
  },
  monthly: {
    current: 9200,
    target: 12000,
  },
  annually: {
    current: 15800,
    target: 22000,
  },
}
