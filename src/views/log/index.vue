<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import type { SystemLog, LoginLog } from '@/types/log'
import { getSystemLogListApi, getLoginLogListApi } from '@/api/log'

const activeTab = ref('operation')
const loading = ref(false)
const systemLogs = ref<SystemLog[]>([])
const loginLogs = ref<LoginLog[]>([])
const systemTotal = ref(0)
const loginTotal = ref(0)

const systemQuery = reactive({ page: 1, pageSize: 10, keyword: '', module: '' })
const loginQuery = reactive({ page: 1, pageSize: 10, keyword: '' })

const moduleOptions = ['用户管理', '角色管理', '菜单管理', '权限管理', '审批管理', '登录']

async function fetchSystemLogs() {
  loading.value = true
  try {
    const res = await getSystemLogListApi(systemQuery)
    systemLogs.value = res.data.list
    systemTotal.value = res.data.total
  } finally {
    loading.value = false
  }
}

async function fetchLoginLogs() {
  loading.value = true
  try {
    const res = await getLoginLogListApi(loginQuery)
    loginLogs.value = res.data.list
    loginTotal.value = res.data.total
  } finally {
    loading.value = false
  }
}

function onTabChange(tab: string | number) {
  if (tab === 'operation') fetchSystemLogs()
  else fetchLoginLogs()
}

onMounted(fetchSystemLogs)
</script>

<template>
  <div class="page-card">
    <el-tabs v-model="activeTab" @tab-change="onTabChange">
      <el-tab-pane label="操作日志" name="operation">
        <div class="search-bar">
          <el-form :inline="true" @submit.prevent="fetchSystemLogs">
            <el-form-item label="关键词">
              <el-input v-model="systemQuery.keyword" placeholder="用户名/操作" clearable />
            </el-form-item>
            <el-form-item label="模块">
              <el-select v-model="systemQuery.module" clearable placeholder="全部" style="width: 140px">
                <el-option v-for="m in moduleOptions" :key="m" :label="m" :value="m" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="fetchSystemLogs">搜索</el-button>
            </el-form-item>
          </el-form>
        </div>

        <el-table v-loading="loading" :data="systemLogs" stripe border>
          <el-table-column prop="id" label="ID" width="70" />
          <el-table-column prop="username" label="操作用户" width="120" />
          <el-table-column prop="module" label="模块" width="120" />
          <el-table-column prop="action" label="操作内容" />
          <el-table-column prop="ip" label="IP" width="140" />
          <el-table-column prop="status" label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
                {{ row.status === 1 ? '成功' : '失败' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="操作时间" width="170" />
        </el-table>

        <div class="pagination-wrap">
          <el-pagination
            v-model:current-page="systemQuery.page"
            v-model:page-size="systemQuery.pageSize"
            :total="systemTotal"
            layout="total, sizes, prev, pager, next"
            @change="fetchSystemLogs"
          />
        </div>
      </el-tab-pane>

      <el-tab-pane label="登录日志" name="login">
        <div class="search-bar">
          <el-form :inline="true" @submit.prevent="fetchLoginLogs">
            <el-form-item label="用户名">
              <el-input v-model="loginQuery.keyword" placeholder="用户名" clearable />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="fetchLoginLogs">搜索</el-button>
            </el-form-item>
          </el-form>
        </div>

        <el-table v-loading="loading" :data="loginLogs" stripe border>
          <el-table-column prop="id" label="ID" width="70" />
          <el-table-column prop="username" label="用户名" width="120" />
          <el-table-column prop="ip" label="IP" width="140" />
          <el-table-column prop="location" label="地点" width="100" />
          <el-table-column prop="browser" label="浏览器" width="140" />
          <el-table-column prop="status" label="状态" width="80">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
                {{ row.status === 1 ? '成功' : '失败' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="message" label="消息" />
          <el-table-column prop="createTime" label="登录时间" width="170" />
        </el-table>

        <div class="pagination-wrap">
          <el-pagination
            v-model:current-page="loginQuery.page"
            v-model:page-size="loginQuery.pageSize"
            :total="loginTotal"
            layout="total, sizes, prev, pager, next"
            @change="fetchLoginLogs"
          />
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
