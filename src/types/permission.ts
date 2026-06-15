export interface Permission {
  id: number
  name: string
  code: string
  menuId: number
  description: string
}

export interface PermissionForm {
  id?: number
  name: string
  code: string
  menuId: number
  description: string
}
