export interface SystemLog {
  id: number
  username: string
  module: string
  action: string
  ip: string
  status: 0 | 1
  createTime: string
}

export interface LoginLog {
  id: number
  username: string
  ip: string
  location: string
  browser: string
  status: 0 | 1
  message: string
  createTime: string
}
