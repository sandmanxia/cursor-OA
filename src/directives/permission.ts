import type { Directive, DirectiveBinding } from 'vue'
import { useUserStore } from '@/stores/user'

const permission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    const { value } = binding
    if (!value) return

    const userStore = useUserStore()
    const codes = Array.isArray(value) ? value : [value]
    const has = codes.some((code) => userStore.hasPermission(code))

    if (!has) {
      el.parentNode?.removeChild(el)
    }
  },
}

export default permission
