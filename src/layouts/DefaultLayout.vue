<script setup lang="ts">
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import { useAppStore } from '@/stores/app'
// import { computed } from 'vue'

const appStore = useAppStore()
const mainStyle = computed(() => ({
  marginLeft: appStore.sidebarCollapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
}))
</script>

<template>
  <div class="layout">
    <AppSidebar />
    <div class="layout-main" :style="mainStyle">
      <AppHeader />
      <main class="layout-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  background: var(--bg-color);
}

.layout-main {
  transition: margin-left 0.3s;
  min-height: 100vh;
}

.layout-content {
  padding: 16px;
  min-height: calc(100vh - var(--header-height));
}
</style>
