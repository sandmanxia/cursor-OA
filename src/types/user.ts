export interface User {
  id: number
  username: string
  nickname: string
  email: string
  phone: string
  status: 0 | 1
  roleIds: number[]
  createTime: string
}

export interface UserForm {
  id?: number
  username: string
  nickname: string
  email: string
  phone: string
  status: 0 | 1
  roleIds: number[]
  password?: string
}
