import type { PageParams } from '@/types/auth'
import type { Role, RoleForm } from '@/types/role'
import { mockRequest } from '@/mock/request'
import { mockRoles } from '@/mock/data'
import { paginate, genId, now } from '@/utils/helpers'

export async function getRoleListApi(params: PageParams) {
  let list = [...mockRoles]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter(
      (r) => r.name.includes(kw) || r.code.toLowerCase().includes(kw),
    )
  }
  return mockRequest(paginate(list, params.page, params.pageSize))
}

export async function getAllRolesApi() {
  return mockRequest(mockRoles)
}

export async function createRoleApi(data: RoleForm) {
  const role: Role = {
    id: genId(mockRoles),
    ...data,
    createTime: now(),
  }
  mockRoles.push(role)
  return mockRequest(role)
}

export async function updateRoleApi(data: RoleForm) {
  const index = mockRoles.findIndex((r) => r.id === data.id)
  if (index === -1) throw new Error('角色不存在')
  mockRoles[index] = { ...mockRoles[index], ...data, id: data.id! }
  return mockRequest(mockRoles[index])
}

export async function deleteRoleApi(id: number) {
  if (id === 1) throw new Error('不能删除超级管理员角色')
  const index = mockRoles.findIndex((r) => r.id === id)
  if (index === -1) throw new Error('角色不存在')
  mockRoles.splice(index, 1)
  return mockRequest(null)
}
