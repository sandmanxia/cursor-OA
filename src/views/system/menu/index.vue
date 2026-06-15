<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { Menu, MenuForm } from '@/types/menu'
import { getMenuTreeApi, createMenuApi, updateMenuApi, deleteMenuApi } from '@/api/menu'

const loading = ref(false)
const tableData = ref<Menu[]>([])
const dialogVisible = ref(false)
const dialogTitle = ref('新增菜单')
const formRef = ref<FormInstance>()

const defaultForm = (): MenuForm => ({
  parentId: 0,
  title: '',
  path: '',
  component: '',
  icon: '',
  type: 1,
  sort: 0,
  hidden: false,
  permission: '',
})

const form = reactive<MenuForm>(defaultForm())

const rules: FormRules = {
  title: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
}

const typeOptions = [
  { label: '目录', value: 0 },
  { label: '菜单', value: 1 },
  { label: '按钮', value: 2 },
]

async function fetchData() {
  loading.value = true
  try {
    const res = await getMenuTreeApi()
    tableData.value = res.data
  } finally {
    loading.value = false
  }
}

function handleAdd(parentId = 0) {
  dialogTitle.value = '新增菜单'
  Object.assign(form, defaultForm(), { parentId })
  dialogVisible.value = true
}

function handleEdit(row: Menu) {
  dialogTitle.value = '编辑菜单'
  Object.assign(form, { ...row })
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  try {
    if (form.id) {
      await updateMenuApi(form)
      ElMessage.success('更新成功')
    } else {
      await createMenuApi(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '操作失败')
  }
}

async function handleDelete(row: Menu) {
  await ElMessageBox.confirm(`确定删除菜单「${row.title}」？`, '提示', { type: 'warning' })
  try {
    await deleteMenuApi(row.id)
    ElMessage.success('删除成功')
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '删除失败')
  }
}

onMounted(fetchData)
</script>

<template>
  <div class="page-card">
    <div class="table-toolbar">
      <span>菜单列表</span>
      <el-button v-permission="'menu:add'" type="primary" @click="handleAdd()">新增菜单</el-button>
    </div>

    <el-table v-loading="loading" :data="tableData" row-key="id" stripe border default-expand-all>
      <el-table-column prop="title" label="菜单名称" width="200" />
      <el-table-column prop="icon" label="图标" width="80">
        <template #default="{ row }">
          <el-icon v-if="row.icon"><component :is="row.icon" /></el-icon>
        </template>
      </el-table-column>
      <el-table-column prop="type" label="类型" width="80">
        <template #default="{ row }">
          {{ typeOptions.find((t) => t.value === row.type)?.label }}
        </template>
      </el-table-column>
      <el-table-column prop="path" label="路由路径" />
      <el-table-column prop="component" label="组件路径" />
      <el-table-column prop="permission" label="权限标识" width="140" />
      <el-table-column prop="sort" label="排序" width="70" />
      <el-table-column prop="hidden" label="隐藏" width="70">
        <template #default="{ row }">
          <el-tag :type="row.hidden ? 'info' : 'success'" size="small">
            {{ row.hidden ? '是' : '否' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button v-permission="'menu:add'" link type="primary" @click="handleAdd(row.id)">新增</el-button>
          <el-button v-permission="'menu:edit'" link type="primary" @click="handleEdit(row)">编辑</el-button>
          <el-button v-permission="'menu:delete'" link type="danger" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="520px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="菜单名称" prop="title">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="类型">
          <el-radio-group v-model="form.type">
            <el-radio v-for="t in typeOptions" :key="t.value" :value="t.value">{{ t.label }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="路由路径">
          <el-input v-model="form.path" placeholder="/system/user" />
        </el-form-item>
        <el-form-item label="组件路径">
          <el-input v-model="form.component" placeholder="system/user/index" />
        </el-form-item>
        <el-form-item label="图标">
          <el-input v-model="form.icon" placeholder="Element Plus 图标名" />
        </el-form-item>
        <el-form-item label="权限标识">
          <el-input v-model="form.permission" placeholder="user:list" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" />
        </el-form-item>
        <el-form-item label="是否隐藏">
          <el-switch v-model="form.hidden" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
