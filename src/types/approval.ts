export type ApprovalStatus = 'draft' | 'pending' | 'approved' | 'rejected'

export interface Approval {
  id: number
  title: string
  type: string
  applicant: string
  status: ApprovalStatus
  content: string
  createTime: string
  updateTime: string
  approver?: string
  comment?: string
}

export interface ApprovalForm {
  id?: number
  title: string
  type: string
  content: string
}

export const APPROVAL_STATUS_MAP: Record<ApprovalStatus, { label: string; type: string }> = {
  draft: { label: '草稿', type: 'info' },
  pending: { label: '待审批', type: 'warning' },
  approved: { label: '已通过', type: 'success' },
  rejected: { label: '已驳回', type: 'danger' },
}
