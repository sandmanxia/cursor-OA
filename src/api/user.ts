import type { PageParams } from '@/types/auth'
import type { User, UserForm } from '@/types/user'
import { mockRequest } from '@/mock/request'
import { mockUsers, mockRoles } from '@/mock/data'
import { paginate, genId, now } from '@/utils/helpers'

export async function getUserListApi(params: PageParams & { status?: number }) {
  let list = [...mockUsers]
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    list = list.filter(
      (u) =>
        u.username.toLowerCase().includes(kw) ||
        u.nickname.includes(kw) ||
        u.phone.includes(kw),
    )
  }
  if (params.status !== undefined && params.status !== -1) {
    list = list.filter((u) => u.status === params.status)
  }
  return mockRequest(paginate(list, params.page, params.pageSize))
}

export async function createUserApi(data: UserForm) {
  const exists = mockUsers.some((u) => u.username === data.username)
  if (exists) throw new Error('用户名已存在')
  const user: User = {
    id: genId(mockUsers),
    username: data.username,
    nickname: data.nickname,
    email: data.email,
    phone: data.phone,
    status: data.status,
    roleIds: data.roleIds,
    createTime: now(),
  }
  mockUsers.push(user)
  return mockRequest(user)
}

export async function updateUserApi(data: UserForm) {
  const index = mockUsers.findIndex((u) => u.id === data.id)
  if (index === -1) throw new Error('用户不存在')
  mockUsers[index] = { ...mockUsers[index], ...data, id: data.id! }
  return mockRequest(mockUsers[index])
}

export async function deleteUserApi(id: number) {
  const index = mockUsers.findIndex((u) => u.id === id)
  if (index === -1) throw new Error('用户不存在')
  if (id === 1) throw new Error('不能删除超级管理员')
  mockUsers.splice(index, 1)
  return mockRequest(null)
}

export function getRoleName(roleIds: number[]): string {
  return mockRoles
    .filter((r) => roleIds.includes(r.id))
    .map((r) => r.name)
    .join('、')
}

export async function getAllRolesApi() {
  return mockRequest(mockRoles.filter((r) => r.status === 1))
}
