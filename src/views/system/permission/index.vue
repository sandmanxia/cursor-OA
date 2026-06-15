<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { Permission, PermissionForm } from '@/types/permission'
import type { Menu } from '@/types/menu'
import {
  getPermissionListApi,
  createPermissionApi,
  updatePermissionApi,
  deletePermissionApi,
} from '@/api/permission'
import { getAllMenusApi } from '@/api/menu'

const loading = ref(false)
const tableData = ref<Permission[]>([])
const total = ref(0)
const menus = ref<Menu[]>([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增权限')
const formRef = ref<FormInstance>()

const query = reactive({ page: 1, pageSize: 10, keyword: '', menuId: undefined as number | undefined })

const defaultForm = (): PermissionForm => ({
  name: '',
  code: '',
  menuId: 0,
  description: '',
})

const form = reactive<PermissionForm>(defaultForm())

const rules: FormRules = {
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入权限编码', trigger: 'blur' }],
  menuId: [{ required: true, message: '请选择所属菜单', trigger: 'change' }],
}

function getMenuName(menuId: number) {
  return menus.value.find((m) => m.id === menuId)?.title ?? '-'
}

async function fetchData() {
  loading.value = true
  try {
    const res = await getPermissionListApi(query)
    tableData.value = res.data.list
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

async function fetchMenus() {
  const res = await getAllMenusApi()
  menus.value = res.data.filter((m) => m.type === 1)
}

function handleAdd() {
  dialogTitle.value = '新增权限'
  Object.assign(form, defaultForm())
  dialogVisible.value = true
}

function handleEdit(row: Permission) {
  dialogTitle.value = '编辑权限'
  Object.assign(form, { ...row })
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  try {
    if (form.id) {
      await updatePermissionApi(form)
      ElMessage.success('更新成功')
    } else {
      await createPermissionApi(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '操作失败')
  }
}

async function handleDelete(row: Permission) {
  await ElMessageBox.confirm(`确定删除权限「${row.name}」？`, '提示', { type: 'warning' })
  try {
    await deletePermissionApi(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '删除失败')
  }
}

onMounted(() => {
  fetchData()
  fetchMenus()
})
</script>

<template>
  <div class="page-card">
    <div class="search-bar">
      <el-form :inline="true" @submit.prevent="fetchData">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="权限名称/编码" clearable />
        </el-form-item>
        <el-form-item label="所属菜单">
          <el-select v-model="query.menuId" clearable placeholder="全部" style="width: 160px">
            <el-option v-for="m in menus" :key="m.id" :label="m.title" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-toolbar">
      <span>权限列表</span>
      <el-button v-permission="'permission:add'" type="primary" @click="handleAdd">新增权限</el-button>
    </div>

    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="权限名称" width="150" />
      <el-table-column prop="code" label="权限编码" width="160" />
      <el-table-column label="所属菜单" width="140">
        <template #default="{ row }">{{ getMenuName(row.menuId) }}</template>
      </el-table-column>
      <el-table-column prop="description" label="描述" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button v-permission="'permission:edit'" link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button v-permission="'permission:delete'" link type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <div class="pagination-wrap">
      <el-pagination
        v-model:current-page="query.page"
        v-model:page-size="query.pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next"
        @change="fetchData"
      />
    </div>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="权限编码" prop="code">
          <el-input v-model="form.code" placeholder="如 user:add" />
        </el-form-item>
        <el-form-item label="所属菜单" prop="menuId">
          <el-select v-model="form.menuId" style="width: 100%">
            <el-option v-for="m in menus" :key="m.id" :label="m.title" :value="m.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
