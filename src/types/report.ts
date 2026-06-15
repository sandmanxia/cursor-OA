export interface ReportStats {
  userTotal: number
  userGrowth: number
  approvalTotal: number
  approvalPending: number
  todayLogin: number
  todayOperation: number
}

export interface ChartData {
  labels: string[]
  values: number[]
}

export interface DashboardData {
  stats: ReportStats
  userTrend: ChartData
  approvalTrend: ChartData
  roleDistribution: { name: string; value: number }[]
}
