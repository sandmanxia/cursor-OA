# cursor-OA 后台管理系统

基于 Vue 3 + TypeScript + Vite 的企业办公自动化（OA）后台管理系统。

## 技术栈

- **Vue 3** + **TypeScript**
- **Vite** 构建工具
- **Pinia** 状态管理
- **Vue Router** 路由管理
- **Element Plus** UI 组件库
- **Axios** HTTP 请求
- **ECharts** 数据可视化

## 功能模块

| 模块 | 说明 |
|------|------|
| 登录 | 账号密码登录、Token 鉴权、记住我 |
| 用户管理 | 用户 CRUD、角色分配、状态管理 |
| 角色管理 | 角色 CRUD、菜单/按钮权限分配 |
| 菜单管理 | 树形菜单 CRUD、路由配置 |
| 权限管理 | 权限码 CRUD、按钮级权限控制 |
| 审批管理 | 发起审批、待办审批、通过/驳回 |
| 系统日志 | 操作日志、登录日志 |
| 报表统计 | ECharts 数据看板 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 演示账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 超级管理员 |
| zhangsan | 123456 | 部门经理 |
| lisi | 123456 | 部门经理 |

## 项目结构

```
src/
├── api/           # API 接口
├── components/    # 公共组件
├── directives/    # 自定义指令 (v-permission)
├── layouts/       # 布局组件
├── mock/          # Mock 数据
├── router/        # 路由配置
├── stores/        # Pinia 状态
├── types/         # TypeScript 类型
├── utils/         # 工具函数
└── views/         # 页面视图
```

## 说明

当前版本使用 **Mock 数据** 模拟后端接口，可直接运行体验全部功能。对接真实后端时，修改 `src/api/` 下的接口实现即可。
