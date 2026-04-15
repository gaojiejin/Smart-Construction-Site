<template>
  <div class="stats-panel">
    <div class="stats-panel__header">
      <div>
        <p>实时看板</p>
        <h3>无人机巡检指标</h3>
      </div>
      <el-tag size="mini" type="success" effect="dark">
        在线
      </el-tag>
    </div>

    <div class="stats-grid">
      <div class="stats-card">
        <span>在场人员</span>
        <strong>{{ stats.personCount }}</strong>
        <small>地面轨迹同步中</small>
      </div>
      <div class="stats-card stats-card--alert">
        <span>重点告警</span>
        <strong>{{ stats.helmetViolations }}</strong>
        <small>近机作业需提醒</small>
      </div>
      <div class="stats-card">
        <span>巡航高度</span>
        <strong>{{ stats.altitude }}m</strong>
        <small>覆盖核心施工面</small>
      </div>
      <div class="stats-card">
        <span>巡航速度</span>
        <strong>{{ stats.speed }}m/s</strong>
        <small>处于稳定巡航区间</small>
      </div>
    </div>

    <div class="stats-progress">
      <div class="stats-progress__title">
        <span>无人机电量</span>
        <strong>{{ stats.battery }}%</strong>
      </div>
      <el-progress
        :percentage="stats.battery"
        :stroke-width="12"
        :show-text="false"
        :color="batteryColor"
      />
    </div>

    <div class="stats-list">
      <div>
        <span>飞行时长</span>
        <strong>{{ stats.flightTime }}</strong>
      </div>
      <div>
        <span>风速</span>
        <strong>{{ stats.windSpeed }}m/s</strong>
      </div>
      <div>
        <span>图传信号</span>
        <strong>{{ stats.signal }}</strong>
      </div>
    </div>

    <div class="stats-actions">
      <el-button type="primary" icon="el-icon-refresh" @click="$emit('refresh')">
        刷新数据
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MonitorStatsPanel',
  props: {
    stats: {
      type: Object,
      required: true
    }
  },
  computed: {
    batteryColor () {
      if (this.stats.battery > 60) {
        return '#2ee784'
      }

      if (this.stats.battery > 30) {
        return '#ffb347'
      }

      return '#ff5d73'
    }
  }
}
</script>

<style scoped>
.stats-panel {
  height: 100%;
  min-height: 0;
  padding: 22px;
  border-radius: 26px;
  background: linear-gradient(180deg, rgba(7, 29, 48, 0.96), rgba(4, 18, 31, 0.94));
  border: 1px solid rgba(95, 187, 255, 0.14);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  gap: 18px;
  overflow: hidden;
}

.stats-panel__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.stats-panel__header p,
.stats-panel__header h3 {
  margin: 0;
}

.stats-panel__header p {
  color: #78a3cf;
  font-size: 12px;
}

.stats-panel__header h3 {
  color: #f5fbff;
  font-size: 22px;
  margin-top: 4px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.stats-card {
  min-height: 0;
  padding: 15px 16px;
  border-radius: 18px;
  background: rgba(10, 40, 64, 0.7);
  border: 1px solid rgba(93, 174, 255, 0.16);
}

.stats-card--alert {
  background: rgba(74, 17, 29, 0.66);
  border-color: rgba(255, 111, 138, 0.22);
}

.stats-card span,
.stats-card strong,
.stats-card small {
  display: block;
}

.stats-card span,
.stats-card small {
  color: #81a7c9;
}

.stats-card strong {
  margin: 8px 0 6px;
  color: #ffffff;
  font-size: 28px;
}

.stats-progress {
  padding: 16px;
  border-radius: 18px;
  background: rgba(9, 38, 60, 0.58);
  border: 1px solid rgba(93, 174, 255, 0.16);
}

.stats-progress__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.stats-progress__title span {
  color: #93b8d8;
}

.stats-progress__title strong {
  color: #ffffff;
}

.stats-list {
  display: grid;
  gap: 10px;
  min-height: 0;
}

.stats-list div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(10, 36, 58, 0.62);
  border: 1px solid rgba(93, 174, 255, 0.12);
}

.stats-list span {
  color: #85a9ca;
}

.stats-list strong {
  color: #f3faff;
}

.stats-actions {
  margin-top: auto;
  display: grid;
  gap: 12px;
}

.stats-actions .el-button {
  width: 100%;
}
</style>

