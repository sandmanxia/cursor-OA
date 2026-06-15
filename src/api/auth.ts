import type { LoginForm, LoginResult, UserInfo } from '@/types/auth'
import type { Menu } from '@/types/menu'
import { mockRequest, mockError } from '@/mock/request'
import {
  mockUsers,
  mockRoles,
  mockMenus,
  mockPermissions,
  PASSWORD_MAP,
} from '@/mock/data'
import { listToTree } from '@/utils/tree'

export async function loginApi(data: LoginForm) {
  const user = mockUsers.find((u) => u.username === data.username)
  if (!user || PASSWORD_MAP[data.username] !== data.password) {
    return mockError('用户名或密码错误')
  }
  if (user.status === 0) {
    return mockError('账号已被禁用')
  }
  const token = `mock-token-${user.id}-${Date.now()}`
  return mockRequest<LoginResult>({ token })
}

export async function getUserInfoApi(): Promise<UserInfo> {
  const userId = getCurrentUserId()
  const user = mockUsers.find((u) => u.id === userId)
  if (!user) throw new Error('用户不存在')

  const roles = mockRoles
    .filter((r) => user.roleIds.includes(r.id))
    .map((r) => r.code)

  const permissionIds = mockRoles
    .filter((r) => user.roleIds.includes(r.id))
    .flatMap((r) => r.permissionIds)

  const permissions = mockPermissions
    .filter((p) => permissionIds.includes(p.id))
    .map((p) => p.code)

  if (roles.includes('admin')) {
    permissions.push(...mockPermissions.map((p) => p.code))
  }

  return {
    id: user.id,
    username: user.username,
    nickname: user.nickname,
    avatar: '',
    roles: [...new Set(roles)],
    permissions: [...new Set(permissions)],
  }
}

export async function getUserMenusApi(): Promise<Menu[]> {
  const userId = getCurrentUserId()
  const user = mockUsers.find((u) => u.id === userId)!
  const isAdmin = user.roleIds.includes(1)

  let menuIds: number[]
  if (isAdmin) {
    menuIds = mockMenus.map((m) => m.id)
  } else {
    menuIds = mockRoles
      .filter((r) => user.roleIds.includes(r.id))
      .flatMap((r) => r.menuIds)
  }

  const menus = mockMenus.filter((m) => menuIds.includes(m.id) && m.type !== 2)
  return listToTree(menus)
}

function getCurrentUserId(): number {
  const token = localStorage.getItem('cursor_oa_token') || sessionStorage.getItem('cursor_oa_token')
  if (!token) return 1
  const match = token.match(/mock-token-(\d+)/)
  return match ? Number(match[1]) : 1
}

export async function logoutApi() {
  return mockRequest(null)
}
