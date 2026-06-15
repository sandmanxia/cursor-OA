import type { PageParams } from '@/types/auth'
import { mockRequest } from '@/mock/request'
import { mockSystemLogs, mockLoginLogs } from '@/mock/data'
import { paginate } from '@/utils/helpers'

export async function getSystemLogListApi(params: PageParams & { module?: string }) {
  let list = [...mockSystemLogs]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter(
      (l) => l.username.includes(kw) || l.action.includes(kw),
    )
  }
  if (params.module) {
    list = list.filter((l) => l.module === params.module)
  }
  list.sort((a, b) => b.createTime.localeCompare(a.createTime))
  return mockRequest(paginate(list, params.page, params.pageSize))
}

export async function getLoginLogListApi(params: PageParams) {
  let list = [...mockLoginLogs]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter((l) => l.username.includes(kw))
  }
  list.sort((a, b) => b.createTime.localeCompare(a.createTime))
  return mockRequest(paginate(list, params.page, params.pageSize))
}
