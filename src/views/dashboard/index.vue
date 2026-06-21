<script setup lang="ts">
// import { ref, onMounted } from 'vue'
import { getDashboardDataApi } from '@/api/report'
import type { DashboardData } from '@/types/report'
import { mockApprovals } from '@/mock/data'
import { APPROVAL_STATUS_MAP, type ApprovalStatus } from '@/types/approval'

const stats = ref<DashboardData['stats'] | null>(null)
const recentApprovals = ref(mockApprovals.slice(0, 5))

onMounted(async () => {
  const res = await getDashboardDataApi()
  stats.value = res.data.stats
})
</script>

<template>
  <div class="dashboard">
    <el-row :gutter="16" class="stat-row">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #409eff20; color: #409eff">
            <el-icon :size="28"><User /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.userTotal ?? '-' }}</div>
            <div class="stat-label">用户总数</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #e6a23c20; color: #e6a23c">
            <el-icon :size="28"><DocumentChecked /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.approvalPending ?? '-' }}</div>
            <div class="stat-label">待审批</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #67c23a20; color: #67c23a">
            <el-icon :size="28"><TrendCharts /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.todayLogin ?? '-' }}</div>
            <div class="stat-label">今日登录</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #f56c6c20; color: #f56c6c">
            <el-icon :size="28"><Operation /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ stats?.todayOperation ?? '-' }}</div>
            <div class="stat-label">今日操作</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" style="margin-top: 16px">
      <el-col :span="24">
        <el-card shadow="hover">
          <template #header>
            <span>最近审批</span>
          </template>
          <el-table :data="recentApprovals" stripe>
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="applicant" label="申请人" width="120" />
            <el-table-column prop="status" label="状态" width="100">
              <template #default="{ row }">
                <el-tag :type="(APPROVAL_STATUS_MAP[row.status as ApprovalStatus]?.type as any) || 'info'" size="small">
                  {{ APPROVAL_STATUS_MAP[row.status as ApprovalStatus]?.label }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="createTime" label="申请时间" width="180" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.stat-card :deep(.el-card__body) {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 4px;
}
</style>
