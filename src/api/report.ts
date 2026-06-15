import type { DashboardData } from '@/types/report'
import { mockRequest } from '@/mock/request'
import { mockUsers, mockApprovals, mockRoles } from '@/mock/data'

export async function getDashboardDataApi() {
  const pendingCount = mockApprovals.filter((a) => a.status === 'pending').length

  const data: DashboardData = {
    stats: {
      userTotal: mockUsers.length,
      userGrowth: 12.5,
      approvalTotal: mockApprovals.length,
      approvalPending: pendingCount,
      todayLogin: 28,
      todayOperation: 156,
    },
    userTrend: {
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      values: [2, 3, 4, 4, 5, 5],
    },
    approvalTrend: {
      labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
      values: [8, 12, 15, 10, 18, 22],
    },
    roleDistribution: mockRoles.map((r) => ({
      name: r.name,
      value: mockUsers.filter((u) => u.roleIds.includes(r.id)).length,
    })),
  }

  return mockRequest(data)
}
