export type MenuType = 0 | 1 | 2 // 0目录 1菜单 2按钮

export interface Menu {
  id: number
  parentId: number
  title: string
  path: string
  component: string
  icon: string
  type: MenuType
  sort: number
  hidden: boolean
  permission?: string
  children?: Menu[]
}

export interface MenuForm {
  id?: number
  parentId: number
  title: string
  path: string
  component: string
  icon: string
  type: MenuType
  sort: number
  hidden: boolean
  permission?: string
}
