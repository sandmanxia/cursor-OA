<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type { Approval, ApprovalForm, ApprovalStatus } from '@/types/approval'
import { APPROVAL_STATUS_MAP } from '@/types/approval'
import {
  getApprovalListApi,
  createApprovalApi,
  auditApprovalApi,
  deleteApprovalApi,
} from '@/api/approval'

const loading = ref(false)
const tableData = ref<Approval[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const auditDialogVisible = ref(false)
const formRef = ref<FormInstance>()
const currentRow = ref<Approval | null>(null)
const auditComment = ref('')

const query = reactive({
  page: 1,
  pageSize: 10,
  keyword: '',
  status: '' as ApprovalStatus | '',
  type: '',
})

const typeOptions = ['请假', '报销', '采购', '加班', '人事']

const defaultForm = (): ApprovalForm => ({
  title: '',
  type: '请假',
  content: '',
})

const form = reactive<ApprovalForm>(defaultForm())

const rules: FormRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }],
}

async function fetchData() {
  loading.value = true
  try {
    const res = await getApprovalListApi(query)
    tableData.value = res.data.list
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

function handleAdd() {
  Object.assign(form, defaultForm())
  dialogVisible.value = true
}

async function handleSubmit() {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return
  try {
    await createApprovalApi(form)
    ElMessage.success('提交成功')
    dialogVisible.value = false
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '提交失败')
  }
}

function openAudit(row: Approval) {
  currentRow.value = row
  auditComment.value = ''
  auditDialogVisible.value = true
}

async function handleAudit(status: 'approved' | 'rejected') {
  if (!currentRow.value) return
  try {
    await auditApprovalApi(currentRow.value.id, status, auditComment.value)
    ElMessage.success(status === 'approved' ? '已通过' : '已驳回')
    auditDialogVisible.value = false
    fetchData()
  } catch (e: unknown) {
    ElMessage.error(e instanceof Error ? e.message : '操作失败')
  }
}

async function handleDelete(row: Approval) {
  await ElMessageBox.confirm(`确定删除审批「${row.title}」？`, '提示', { type: 'warning' })
  try {
    await deleteApprovalApi(row.id)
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
    <div class="search-bar">
      <el-form :inline="true" @submit.prevent="fetchData">
        <el-form-item label="关键词">
          <el-input v-model="query.keyword" placeholder="标题/申请人" clearable />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="query.type" clearable placeholder="全部" style="width: 120px">
            <el-option v-for="t in typeOptions" :key="t" :label="t" :value="t" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="query.status" clearable placeholder="全部" style="width: 120px">
            <el-option
              v-for="(item, key) in APPROVAL_STATUS_MAP"
              :key="key"
              :label="item.label"
              :value="key"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="fetchData">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div class="table-toolbar">
      <span>审批列表</span>
      <el-button v-permission="'approval:add'" type="primary" @click="handleAdd">发起审批</el-button>
    </div>

    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column prop="id" label="ID" width="70" />
      <el-table-column prop="title" label="标题" />
      <el-table-column prop="type" label="类型" width="80" />
      <el-table-column prop="applicant" label="申请人" width="100" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="(APPROVAL_STATUS_MAP[row.status as ApprovalStatus]?.type as any) || 'info'" size="small">
            {{ APPROVAL_STATUS_MAP[row.status as ApprovalStatus]?.label }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="approver" label="审批人" width="100" />
      <el-table-column prop="createTime" label="申请时间" width="170" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button
            v-if="row.status === 'pending'"
            v-permission="'approval:audit'"
            link
            type="success"
            @click="openAudit(row)"
          >
            审批
          </el-button>
          <el-button link type="primary" @click="ElMessage.info(row.content)">详情</el-button>
          <el-button link type="danger" @click="handleDelete(row)">删除</el-button>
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

    <el-dialog v-model="dialogVisible" title="发起审批" width="500px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-select v-model="form.type" style="width: 100%">
            <el-option v-for="t in typeOptions" :key="t" :label="t" :value="t" />
          </el-select>
        </el-form-item>
        <el-form-item label="内容" prop="content">
          <el-input v-model="form.content" type="textarea" :rows="4" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </template>
    </el-dialog>

    <el-dialog v-model="auditDialogVisible" title="审批操作" width="480px">
      <p style="margin-bottom: 12px">审批事项：{{ currentRow?.title }}</p>
      <el-input v-model="auditComment" type="textarea" :rows="3" placeholder="审批意见" />
      <template #footer>
        <el-button @click="auditDialogVisible = false">取消</el-button>
        <el-button type="danger" @click="handleAudit('rejected')">驳回</el-button>
        <el-button type="success" @click="handleAudit('approved')">通过</el-button>
      </template>
    </el-dialog>
  </div>
</template>
