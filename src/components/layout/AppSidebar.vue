<script setup lang="ts">
/* import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router' */
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'
import type { Menu } from '@/types/menu'
import { OfficeBuilding } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()

const activeMenu = computed(() => route.path)

function navigate(menu: Menu) {
  if (menu.path && menu.type === 1) {
    router.push(menu.path)
  }
}
</script>

<template>
  <aside
    class="sidebar"
    :class="{ collapsed: appStore.sidebarCollapsed }"
  >
    <div class="logo">
      <el-icon :size="24"><OfficeBuilding /></el-icon>
      <span v-show="!appStore.sidebarCollapsed" class="logo-text">cursor-OA</span>
    </div>
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="appStore.sidebarCollapsed"
        background-color="#001529"
        text-color="#ffffffa6"
        active-text-color="#fff"
        :collapse-transition="false"
      >
        <template v-for="menu in userStore.menus" :key="menu.id">
          <el-sub-menu v-if="menu.children?.length" :index="menu.path || String(menu.id)">
            <template #title>
              <el-icon v-if="menu.icon"><component :is="menu.icon" /></el-icon>
              <span>{{ menu.title }}</span>
            </template>
            <el-menu-item
              v-for="child in menu.children"
              :key="child.id"
              :index="child.path"
              @click="navigate(child)"
            >
              <el-icon v-if="child.icon"><component :is="child.icon" /></el-icon>
              <span>{{ child.title }}</span>
            </el-menu-item>
          </el-sub-menu>
          <el-menu-item
            v-else
            :index="menu.path"
            @click="navigate(menu)"
          >
            <el-icon v-if="menu.icon"><component :is="menu.icon" /></el-icon>
            <span>{{ menu.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: var(--sidebar-width);
  background: #001529;
  z-index: 100;
  transition: width 0.3s;
  display: flex;
  flex-direction: column;
}

.sidebar.collapsed {
  width: var(--sidebar-collapsed-width);
}

.logo {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  border-bottom: 1px solid #ffffff1a;
}

.logo-text {
  white-space: nowrap;
}

.el-menu {
  border-right: none;
}
</style>
