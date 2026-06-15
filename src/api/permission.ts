import type { PageParams } from '@/types/auth'
import type { Permission, PermissionForm } from '@/types/permission'
import { mockRequest } from '@/mock/request'
import { mockPermissions } from '@/mock/data'
import { paginate, genId } from '@/utils/helpers'

export async function getPermissionListApi(params: PageParams & { menuId?: number }) {
  let list = [...mockPermissions]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter(
      (p) => p.name.includes(kw) || p.code.toLowerCase().includes(kw),
    )
  }
  if (params.menuId) {
    list = list.filter((p) => p.menuId === params.menuId)
  }
  return mockRequest(paginate(list, params.page, params.pageSize))
}

export async function getAllPermissionsApi() {
  return mockRequest([...mockPermissions])
}

export async function createPermissionApi(data: PermissionForm) {
  const perm: Permission = { id: genId(mockPermissions), ...data }
  mockPermissions.push(perm)
  return mockRequest(perm)
}

export async function updatePermissionApi(data: PermissionForm) {
  const index = mockPermissions.findIndex((p) => p.id === data.id)
  if (index === -1) throw new Error('权限不存在')
  mockPermissions[index] = { ...mockPermissions[index], ...data, id: data.id! }
  return mockRequest(mockPermissions[index])
}

export async function deletePermissionApi(id: number) {
  const index = mockPermissions.findIndex((p) => p.id === id)
  if (index === -1) throw new Error('权限不存在')
  mockPermissions.splice(index, 1)
  return mockRequest(null)
}
