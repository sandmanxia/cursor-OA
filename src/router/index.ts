import { createRouter, createWebHistory } from 'vue-router'
import { constantRoutes } from './routes'
import { getToken } from '@/utils/auth'
import { useUserStore } from '@/stores/user'

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes,
})

const whiteList = ['/login']

router.beforeEach(async (to, _from, next) => {
  document.title = `${to.meta.title || ''} - ${import.meta.env.VITE_APP_TITLE}`

  const token = getToken()
  if (token) {
    if (to.path === '/login') {
      next('/dashboard')
      return
    }
    const userStore = useUserStore()
    if (!userStore.userInfo) {
      try {
        await userStore.fetchUserInfo()
        await userStore.fetchMenus()
      } catch {
        userStore.logout()
        return
      }
    }
    const permission = to.meta.permission as string | undefined
    if (permission && !userStore.hasPermission(permission)) {
      next('/dashboard')
      return
    }
    next()
  } else if (whiteList.includes(to.path)) {
    next()
  } else {
    next('/login')
  }
})

export default router
