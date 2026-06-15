<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { getDashboardDataApi } from '@/api/report'
import type { DashboardData } from '@/types/report'

const stats = ref<DashboardData['stats'] | null>(null)
const userChartRef = ref<HTMLDivElement>()
const approvalChartRef = ref<HTMLDivElement>()
const roleChartRef = ref<HTMLDivElement>()

let userChart: echarts.ECharts | null = null
let approvalChart: echarts.ECharts | null = null
let roleChart: echarts.ECharts | null = null

function initCharts(data: DashboardData) {
  if (userChartRef.value) {
    userChart = echarts.init(userChartRef.value)
    userChart.setOption({
      title: { text: '用户增长趋势', left: 'center', textStyle: { fontSize: 14 } },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: data.userTrend.labels },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{ name: '用户数', type: 'line', smooth: true, data: data.userTrend.values, areaStyle: { opacity: 0.15 } }],
      grid: { left: 50, right: 20, bottom: 30, top: 50 },
      color: ['#409eff'],
    })
  }

  if (approvalChartRef.value) {
    approvalChart = echarts.init(approvalChartRef.value)
    approvalChart.setOption({
      title: { text: '审批量统计', left: 'center', textStyle: { fontSize: 14 } },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: data.approvalTrend.labels },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{ name: '审批数', type: 'bar', data: data.approvalTrend.values, barWidth: '40%' }],
      grid: { left: 50, right: 20, bottom: 30, top: 50 },
      color: ['#67c23a'],
    })
  }

  if (roleChartRef.value) {
    roleChart = echarts.init(roleChartRef.value)
    roleChart.setOption({
      title: { text: '角色分布', left: 'center', textStyle: { fontSize: 14 } },
      tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
      legend: { bottom: 0 },
      series: [{
        type: 'pie',
        radius: ['40%', '65%'],
        data: data.roleDistribution,
        label: { formatter: '{b}\n{d}%' },
      }],
      color: ['#409eff', '#67c23a', '#e6a23c', '#f56c6c'],
    })
  }
}

function handleResize() {
  userChart?.resize()
  approvalChart?.resize()
  roleChart?.resize()
}

onMounted(async () => {
  const res = await getDashboardDataApi()
  stats.value = res.data.stats
  initCharts(res.data)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  userChart?.dispose()
  approvalChart?.dispose()
  roleChart?.dispose()
})
</script>

<template>
  <div class="report-page">
    <el-row :gutter="16" class="stat-row">
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value">{{ stats?.userTotal ?? '-' }}</div>
          <div class="mini-stat-label">用户总数</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value" style="color: #67c23a">+{{ stats?.userGrowth ?? '-' }}%</div>
          <div class="mini-stat-label">用户增长率</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value">{{ stats?.approvalTotal ?? '-' }}</div>
          <div class="mini-stat-label">审批总数</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value" style="color: #e6a23c">{{ stats?.approvalPending ?? '-' }}</div>
          <div class="mini-stat-label">待审批</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value">{{ stats?.todayLogin ?? '-' }}</div>
          <div class="mini-stat-label">今日登录</div>
        </el-card>
      </el-col>
      <el-col :span="4">
        <el-card shadow="hover" class="mini-stat">
          <div class="mini-stat-value">{{ stats?.todayOperation ?? '-' }}</div>
          <div class="mini-stat-label">今日操作</div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" style="margin-top: 16px">
      <el-col :span="12">
        <el-card shadow="hover">
          <div ref="userChartRef" class="chart-box" />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover">
          <div ref="approvalChartRef" class="chart-box" />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" style="margin-top: 16px">
      <el-col :span="12">
        <el-card shadow="hover">
          <div ref="roleChartRef" class="chart-box" />
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.mini-stat {
  text-align: center;
}

.mini-stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.mini-stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 4px;
}

.chart-box {
  height: 320px;
}
</style>
