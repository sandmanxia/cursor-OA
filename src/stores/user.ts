/* import { defineStore } from 'pinia'
import { ref } from 'vue' */
import type { UserInfo, LoginForm } from '@/types/auth'
import type { Menu } from '@/types/menu'
import { loginApi, getUserInfoApi, getUserMenusApi, logoutApi } from '@/api/auth'
import { setToken, removeToken } from '@/utils/auth'
import router from '@/router'

export const useUserStore = defineStore('user', () => {
  const token = ref<string | null>(null)
  const userInfo = ref<UserInfo | null>(null)
  const menus = ref<Menu[]>([])

  async function login(form: LoginForm) {
    const res = await loginApi(form)
    token.value = res.data.token
    setToken(res.data.token, form.remember)
    await fetchUserInfo()
    await fetchMenus()
  }

  async function fetchUserInfo() {
    userInfo.value = await getUserInfoApi()
  }

  async function fetchMenus() {
    menus.value = await getUserMenusApi()
  }

  async function logout() {
    try {
      await logoutApi()
    } finally {
      token.value = null
      userInfo.value = null
      menus.value = []
      removeToken()
      router.push('/login')
    }
  }

  function hasPermission(code: string): boolean {
    if (!userInfo.value) return false
    if (userInfo.value.roles.includes('admin')) return true
    return userInfo.value.permissions.includes(code)
  }

  return { token, userInfo, menus, login, fetchUserInfo, fetchMenus, logout, hasPermission }
})
