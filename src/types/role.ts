export interface Role {
  id: number
  name: string
  code: string
  description: string
  menuIds: number[]
  permissionIds: number[]
  status: 0 | 1
  createTime: string
}

export interface RoleForm {
  id?: number
  name: string
  code: string
  description: string
  menuIds: number[]
  permissionIds: number[]
  status: 0 | 1
}
