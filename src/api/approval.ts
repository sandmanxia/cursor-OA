import type { PageParams } from '@/types/auth'
import type { Approval, ApprovalForm, ApprovalStatus } from '@/types/approval'
import { mockRequest } from '@/mock/request'
import { mockApprovals } from '@/mock/data'
import { paginate, genId, now } from '@/utils/helpers'

export async function getApprovalListApi(
  params: PageParams & { status?: ApprovalStatus | ''; type?: string },
) {
  let list = [...mockApprovals]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter(
      (a) => a.title.includes(kw) || a.applicant.includes(kw),
    )
  }
  if (params.status) {
    list = list.filter((a) => a.status === params.status)
  }
  if (params.type) {
    list = list.filter((a) => a.type === params.type)
  }
  list.sort((a, b) => b.createTime.localeCompare(a.createTime))
  return mockRequest(paginate(list, params.page, params.pageSize))
}

export async function createApprovalApi(data: ApprovalForm) {
  const approval: Approval = {
    id: genId(mockApprovals),
    title: data.title,
    type: data.type,
    content: data.content,
    applicant: '当前用户',
    status: 'pending',
    createTime: now(),
    updateTime: now(),
  }
  mockApprovals.unshift(approval)
  return mockRequest(approval)
}

export async function auditApprovalApi(
  id: number,
  status: 'approved' | 'rejected',
  comment: string,
) {
  const index = mockApprovals.findIndex((a) => a.id === id)
  if (index === -1) throw new Error('审批不存在')
  mockApprovals[index] = {
    ...mockApprovals[index],
    status,
    comment,
    approver: 'admin',
    updateTime: now(),
  }
  return mockRequest(mockApprovals[index])
}

export async function deleteApprovalApi(id: number) {
  const index = mockApprovals.findIndex((a) => a.id === id)
  if (index === -1) throw new Error('审批不存在')
  mockApprovals.splice(index, 1)
  return mockRequest(null)
}
