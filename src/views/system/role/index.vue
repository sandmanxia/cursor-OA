<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { Role, RoleForm } from '@/types/role'
import type { Menu } from '@/types/menu'
import type { Permission } from '@/types/permission'
import { getRoleListApi, createRoleApi, updateRoleApi, deleteRoleApi } from '@/api/role'
import { getAllMenusApi } from '@/api/menu'
import { getAllPermissionsApi } from '@/api/permission'
import { listToTree } from '@/utils/tree'

const loading = ref(false)
const tableData = ref<Role[]>([])
const total = ref(0)
const menuTree = ref<Menu[]>([])
const permissions = ref<Permission[]>([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增角色')
const formRef = ref<FormInstance>()
const menuTreeRef = ref()

const query = reactive({ page: 1, pageSize: 10, keyword: '' })

const defaultForm = (): RoleForm => ({
  name: '',
  code: '',
  description: '',
  menuIds: [],
  permissionIds: [],
  status: 1,
})

const form = reactive<RoleForm>(defaultForm())

const rules: FormRules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入角色编码', trigger: 'blur' }],
}

async function fetchData() {
  loading.value = true
  try {
    const res = await getRoleListApi(query)
    tableData.value = res.data.list
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

async function fetchOptions() {
  const [menuRes, permRes] = await Promise.all([getAllMenusApi(), getAllPermissionsApi()])
  menuTree.value = listToTree(menuRes.data.filter((m) => m.type !== 2))
  permissions.value = permRes.data
}

function handleAdd() {
  dialogTitle.value = '新增角色'
  Object.assign(form, defaultForm())
  form.id?delete form.id:null
  dialogVisible.value = true
}

function handleEdit(row: Role) {
  dialogTitle.value = '编辑角色'
  Object.assign(form, { ...row })
  dialogVisible.value = true
  setTimeout(() => {
    menuTreeRef.value?.setCheckedKeys(form.menuIds)
  }, 100)
}

function onMenuCheck() {
  form.menuIds = menuTreeRef.value?.getCheckedKeys(false) ?? []
}

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  try {
    if (form.id) {
      await updateRoleApi(form)
      ElMessage.success('更新成功')
    } else {
      await createRoleApi(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '操作失败')
  }
}

async function handleDelete(row: Role) {
  await ElMessageBox.confirm(`确定删除角色「${row.name}」？`, '提示', { type: 'warning' })
  try {
    await deleteRoleApi(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '删除失败')
  }
}

onMounted(() => {
  fetchData()
  fetchOptions()
})
</script>

<template>
  <div class="page-card">
    <div class="search-bar">
      <el-form :inline="true" @submit.prevent="fetchData">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="角色名称/编码" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-toolbar">
      <span>角色列表</span>
      <el-button v-permission="'role:add'" type="primary" @click="handleAdd">新增角色</el-button>
    </div>

    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="name" label="角色名称" width="150" />
      <el-table-column prop="code" label="角色编码" width="150" />
      <el-table-column prop="description" label="描述" />
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="170" />
      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <el-button v-permission="'role:edit'" link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button v-permission="'role:delete'" link type="danger" @click="handleDelete(row)">删除</el-button>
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

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="form.name" />
        </el-form-item>
        <el-form-item label="角色编码" prop="code">
          <el-input v-model="form.code" :disabled="!!form.id" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" />
        </el-form-item>
        <el-form-item label="菜单权限">
          <el-tree
            ref="menuTreeRef"
            :data="menuTree"
            show-checkbox
            node-key="id"
            :props="{ label: 'title', children: 'children' }"
            :default-checked-keys="form.menuIds"
            @check="onMenuCheck"
          />
        </el-form-item>
        <el-form-item label="按钮权限">
          <el-checkbox-group v-model="form.permissionIds">
            <el-checkbox v-for="p in permissions" :key="p.id" :value="p.id" :label="p.id">
              {{ p.name }} ({{ p.code }})
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
