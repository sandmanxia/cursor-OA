import type { Menu, MenuForm } from '@/types/menu'
import { mockRequest } from '@/mock/request'
import { mockMenus } from '@/mock/data'
import { listToTree } from '@/utils/tree'
import { genId } from '@/utils/helpers'

export async function getMenuTreeApi() {
  return mockRequest(listToTree([...mockMenus]))
}

export async function getAllMenusApi() {
  return mockRequest([...mockMenus])
}

export async function createMenuApi(data: MenuForm) {
  const menu: Menu = { id: genId(mockMenus), ...data }
  mockMenus.push(menu)
  return mockRequest(menu)
}

export async function updateMenuApi(data: MenuForm) {
  const index = mockMenus.findIndex((m) => m.id === data.id)
  if (index === -1) throw new Error('菜单不存在')
  mockMenus[index] = { ...mockMenus[index], ...data, id: data.id! }
  return mockRequest(mockMenus[index])
}

export async function deleteMenuApi(id: number) {
  const hasChildren = mockMenus.some((m) => m.parentId === id)
  if (hasChildren) throw new Error('存在子菜单，无法删除')
  const index = mockMenus.findIndex((m) => m.id === id)
  if (index === -1) throw new Error('菜单不存在')
  mockMenus.splice(index, 1)
  return mockRequest(null)
}
