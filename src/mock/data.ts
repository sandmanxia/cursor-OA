import type { User } from '@/types/user'
import type { Role } from '@/types/role'
import type { Menu } from '@/types/menu'
import type { Permission } from '@/types/permission'
import type { Approval } from '@/types/approval'
import type { SystemLog, LoginLog } from '@/types/log'

export const mockUsers: User[] = [
  { id: 1, username: 'admin', nickname: '超级管理员', email: 'admin@oa.com', phone: '13800000001', status: 1, roleIds: [1], createTime: '2025-01-01 10:00:00' },
  { id: 2, username: 'zhangsan', nickname: '张三', email: 'zhangsan@oa.com', phone: '13800000002', status: 1, roleIds: [2], createTime: '2025-02-15 09:30:00' },
  { id: 3, username: 'lisi', nickname: '李四', email: 'lisi@oa.com', phone: '13800000003', status: 1, roleIds: [2], createTime: '2025-03-20 14:20:00' },
  { id: 4, username: 'wangwu', nickname: '王五', email: 'wangwu@oa.com', phone: '13800000004', status: 0, roleIds: [3], createTime: '2025-04-10 11:00:00' },
  { id: 5, username: 'zhaoliu', nickname: '赵六', email: 'zhaoliu@oa.com', phone: '13800000005', status: 1, roleIds: [3], createTime: '2025-05-08 16:45:00' },
]

export const mockRoles: Role[] = [
  { id: 1, name: '超级管理员', code: 'admin', description: '拥有全部权限', menuIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], permissionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], status: 1, createTime: '2025-01-01 10:00:00' },
  { id: 2, name: '部门经理', code: 'manager', description: '部门管理权限', menuIds: [1, 6, 7, 8, 9, 10, 11, 12, 13, 14], permissionIds: [1, 2, 11, 12, 13, 14, 15, 16, 17, 18], status: 1, createTime: '2025-01-15 10:00:00' },
  { id: 3, name: '普通员工', code: 'employee', description: '基础操作权限', menuIds: [1, 6, 9, 10, 11, 14], permissionIds: [11, 12, 15, 16, 17, 18], status: 1, createTime: '2025-02-01 10:00:00' },
]

export const mockMenus: Menu[] = [
  { id: 1, parentId: 0, title: '工作台', path: '/dashboard', component: 'dashboard/index', icon: 'Odometer', type: 1, sort: 1, hidden: false },
  { id: 2, parentId: 0, title: '系统管理', path: '/system', component: '', icon: 'Setting', type: 0, sort: 2, hidden: false },
  { id: 3, parentId: 2, title: '用户管理', path: '/system/user', component: 'system/user/index', icon: 'User', type: 1, sort: 1, hidden: false, permission: 'user:list' },
  { id: 4, parentId: 2, title: '角色管理', path: '/system/role', component: 'system/role/index', icon: 'UserFilled', type: 1, sort: 2, hidden: false, permission: 'role:list' },
  { id: 5, parentId: 2, title: '菜单管理', path: '/system/menu', component: 'system/menu/index', icon: 'Menu', type: 1, sort: 3, hidden: false, permission: 'menu:list' },
  { id: 6, parentId: 2, title: '权限管理', path: '/system/permission', component: 'system/permission/index', icon: 'Lock', type: 1, sort: 4, hidden: false, permission: 'permission:list' },
  { id: 7, parentId: 0, title: '审批管理', path: '/approval', component: 'approval/index', icon: 'DocumentChecked', type: 1, sort: 3, hidden: false, permission: 'approval:list' },
  { id: 8, parentId: 0, title: '系统日志', path: '/log', component: 'log/index', icon: 'Notebook', type: 1, sort: 4, hidden: false, permission: 'log:list' },
  { id: 9, parentId: 0, title: '报表统计', path: '/report', component: 'report/index', icon: 'DataAnalysis', type: 1, sort: 5, hidden: false, permission: 'report:view' },
]

export const mockPermissions: Permission[] = [
  { id: 1, name: '用户列表', code: 'user:list', menuId: 3, description: '查看用户列表' },
  { id: 2, name: '新增用户', code: 'user:add', menuId: 3, description: '新增用户' },
  { id: 3, name: '编辑用户', code: 'user:edit', menuId: 3, description: '编辑用户' },
  { id: 4, name: '删除用户', code: 'user:delete', menuId: 3, description: '删除用户' },
  { id: 5, name: '角色列表', code: 'role:list', menuId: 4, description: '查看角色列表' },
  { id: 6, name: '新增角色', code: 'role:add', menuId: 4, description: '新增角色' },
  { id: 7, name: '编辑角色', code: 'role:edit', menuId: 4, description: '编辑角色' },
  { id: 8, name: '删除角色', code: 'role:delete', menuId: 4, description: '删除角色' },
  { id: 9, name: '菜单列表', code: 'menu:list', menuId: 5, description: '查看菜单列表' },
  { id: 10, name: '新增菜单', code: 'menu:add', menuId: 5, description: '新增菜单' },
  { id: 11, name: '编辑菜单', code: 'menu:edit', menuId: 5, description: '编辑菜单' },
  { id: 12, name: '删除菜单', code: 'menu:delete', menuId: 5, description: '删除菜单' },
  { id: 13, name: '权限列表', code: 'permission:list', menuId: 6, description: '查看权限列表' },
  { id: 14, name: '新增权限', code: 'permission:add', menuId: 6, description: '新增权限' },
  { id: 15, name: '编辑权限', code: 'permission:edit', menuId: 6, description: '编辑权限' },
  { id: 16, name: '删除权限', code: 'permission:delete', menuId: 6, description: '删除权限' },
  { id: 17, name: '审批列表', code: 'approval:list', menuId: 7, description: '查看审批列表' },
  { id: 18, name: '发起审批', code: 'approval:add', menuId: 7, description: '发起审批' },
  { id: 19, name: '审批操作', code: 'approval:audit', menuId: 7, description: '审批通过/驳回' },
  { id: 20, name: '日志查看', code: 'log:list', menuId: 8, description: '查看系统日志' },
  { id: 21, name: '报表查看', code: 'report:view', menuId: 9, description: '查看报表统计' },
]

export const mockApprovals: Approval[] = [
  { id: 1, title: '年假申请', type: '请假', applicant: '张三', status: 'pending', content: '申请年假5天，2025-07-01至2025-07-05', createTime: '2025-06-10 09:00:00', updateTime: '2025-06-10 09:00:00' },
  { id: 2, title: '差旅报销', type: '报销', applicant: '李四', status: 'approved', content: '北京出差交通及住宿费用报销，合计3200元', createTime: '2025-06-08 14:30:00', updateTime: '2025-06-09 10:15:00', approver: 'admin', comment: '同意报销' },
  { id: 3, title: '采购申请', type: '采购', applicant: '王五', status: 'rejected', content: '申请采购办公用品一批', createTime: '2025-06-05 11:20:00', updateTime: '2025-06-06 09:00:00', approver: 'admin', comment: '预算不足，暂缓' },
  { id: 4, title: '加班申请', type: '加班', applicant: '赵六', status: 'pending', content: '项目上线加班申请，6月12日-6月14日', createTime: '2025-06-11 16:00:00', updateTime: '2025-06-11 16:00:00' },
  { id: 5, title: '转正申请', type: '人事', applicant: '张三', status: 'approved', content: '试用期已满，申请转正', createTime: '2025-05-20 10:00:00', updateTime: '2025-05-22 15:30:00', approver: 'admin', comment: '表现优秀，同意转正' },
]

export const mockSystemLogs: SystemLog[] = [
  { id: 1, username: 'admin', module: '用户管理', action: '新增用户 zhaoliu', ip: '192.168.1.100', status: 1, createTime: '2025-06-12 08:30:00' },
  { id: 2, username: 'admin', module: '角色管理', action: '编辑角色 部门经理', ip: '192.168.1.100', status: 1, createTime: '2025-06-12 09:15:00' },
  { id: 3, username: 'zhangsan', module: '审批管理', action: '发起审批 年假申请', ip: '192.168.1.101', status: 1, createTime: '2025-06-10 09:00:00' },
  { id: 4, username: 'lisi', module: '登录', action: '用户登录', ip: '192.168.1.102', status: 1, createTime: '2025-06-12 08:00:00' },
  { id: 5, username: 'unknown', module: '登录', action: '登录失败：密码错误', ip: '10.0.0.55', status: 0, createTime: '2025-06-11 23:45:00' },
  { id: 6, username: 'admin', module: '菜单管理', action: '新增菜单 报表统计', ip: '192.168.1.100', status: 1, createTime: '2025-06-09 14:20:00' },
  { id: 7, username: 'wangwu', module: '审批管理', action: '发起审批 采购申请', ip: '192.168.1.103', status: 1, createTime: '2025-06-05 11:20:00' },
  { id: 8, username: 'admin', module: '权限管理', action: '新增权限 report:view', ip: '192.168.1.100', status: 1, createTime: '2025-06-08 10:00:00' },
]

export const mockLoginLogs: LoginLog[] = [
  { id: 1, username: 'admin', ip: '192.168.1.100', location: '北京', browser: 'Chrome 120', status: 1, message: '登录成功', createTime: '2025-06-12 08:00:00' },
  { id: 2, username: 'zhangsan', ip: '192.168.1.101', location: '上海', browser: 'Firefox 115', status: 1, message: '登录成功', createTime: '2025-06-12 08:30:00' },
  { id: 3, username: 'lisi', ip: '192.168.1.102', location: '广州', browser: 'Chrome 120', status: 1, message: '登录成功', createTime: '2025-06-12 08:00:00' },
  { id: 4, username: 'test', ip: '10.0.0.55', location: '未知', browser: 'Chrome 119', status: 0, message: '用户名或密码错误', createTime: '2025-06-11 23:45:00' },
  { id: 5, username: 'admin', ip: '192.168.1.100', location: '北京', browser: 'Chrome 120', status: 1, message: '登录成功', createTime: '2025-06-11 09:00:00' },
]

export const PASSWORD_MAP: Record<string, string> = {
  admin: 'admin123',
  zhangsan: '123456',
  lisi: '123456',
  wangwu: '123456',
  zhaoliu: '123456',
}
