<template>
  <div class="monitor-page">
    <section class="monitor-main">
      <div class="monitor-main__header">
        <div>
          <p>基坑开挖与设备协同作业区</p>
          <h3>无人机实时监控大屏</h3>
        </div>
        <div class="monitor-main__actions">
          <el-tag size="small" type="success" effect="dark">
            在线巡检
          </el-tag>
          <el-button
            type="primary"
            class="monitor-main__button"
            icon="el-icon-monitor"
            @click="openOperationPlatform"
          >
            进入无人机操作平台
          </el-button>
<!--          <el-button-->
<!--            type="primary"-->
<!--            plain-->
<!--            class="monitor-main__button monitor-main__button&#45;&#45;alt"-->
<!--            icon="el-icon-s-platform"-->
<!--            @click="openOperationPlatform2"-->
<!--          >-->
<!--            进入无人机操作平台2-->
<!--          </el-button>-->
        </div>
      </div>

      <div class="monitor-canvas">
        <img :src="sitePanorama" alt="工地监控画面">

<!--        <div-->
<!--          v-for="item in detections"-->
<!--          :key="item.id"-->
<!--          class="monitor-box"-->
<!--          :class="{-->
<!--            'monitor-box&#45;&#45;safe': item.status === 'safe',-->
<!--            'monitor-box&#45;&#45;danger': item.status === 'danger'-->
<!--          }"-->
<!--          :style="boxStyle(item)"-->
<!--        >-->
<!--          <div class="monitor-box__label">-->
<!--            {{ item.label }} · {{ item.confidence }}%-->
<!--          </div>-->
<!--        </div>-->

        <div class="monitor-canvas__scan"></div>
      </div>
    </section>

    <aside class="monitor-side">
      <monitor-stats-panel
        :stats="stats"
        @refresh="refreshMetrics"
        @inspect="simulateInspection"
      />
    </aside>
  </div>
</template>

<script>
import monitorData from '@/assets/data/monitor.json'
import sitePanorama from '@/assets/images/detect/航拍图.png'
import MonitorStatsPanel from '@/components/MonitorStatsPanel.vue'

const cloneStats = (stats) => JSON.parse(JSON.stringify(stats))

export default {
  name: 'DroneMonitorView',
  components: {
    MonitorStatsPanel
  },
  data () {
    return {
      sitePanorama,
      detections: monitorData.detections,
      stats: cloneStats(monitorData.stats)
    }
  },
  methods: {
    boxStyle (item) {
      return {
        left: `${item.left}%`,
        top: `${item.top}%`,
        width: `${item.width}%`,
        height: `${item.height}%`
      }
    },
    refreshMetrics () {
      const nextBattery = Math.max(28, this.stats.battery - Math.floor(Math.random() * 3))
      const nextAltitude = Math.max(72, Math.min(120, this.stats.altitude + (Math.random() > 0.5 ? 2 : -2)))
      const nextSpeed = Number((10 + Math.random() * 4).toFixed(1))
      const nextViolations = Math.max(0, Math.min(5, this.stats.helmetViolations + (Math.random() > 0.6 ? 1 : -1)))

      this.stats = {
        ...this.stats,
        battery: nextBattery,
        altitude: nextAltitude,
        speed: nextSpeed,
        helmetViolations: nextViolations
      }

      this.$message.success('实时巡检数据已刷新')
    },
    simulateInspection () {
      this.$message({
        type: 'warning',
        message: '已触发一次模拟巡检'
      })
    },
    openOperationPlatform () {
      const routeData = this.$router.resolve({
        name: 'DroneOperationPlatform'
      })
      const platformWindow = window.open(routeData.href, '_blank', 'noopener')

      if (!platformWindow) {
        this.$message.warning('新窗口被浏览器拦截，请允许弹窗后重试')
      }
    },
    openOperationPlatform2 () {
      const routeData = this.$router.resolve({
        name: 'DroneOperationPlatform2'
      })
      const platformWindow = window.open(routeData.href, '_blank', 'noopener')

      if (!platformWindow) {
        this.$message.warning('新窗口被浏览器拦截，请允许弹窗后重试')
      }
    }
  }
}
</script>

<style scoped>
.monitor-page {
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(320px, 420px);
  gap: 22px;
  height: 100%;
  min-height: 0;
}

.monitor-main,
.monitor-side {
  min-width: 0;
  min-height: 0;
}

.monitor-main {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.monitor-main__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 20px 22px;
  border-radius: 24px;
  background: rgba(7, 31, 51, 0.7);
  border: 1px solid rgba(95, 187, 255, 0.14);
}

.monitor-main__header p,
.monitor-main__header h3 {
  margin: 0;
}

.monitor-main__header p {
  color: #7caad4;
  font-size: 13px;
}

.monitor-main__header h3 {
  margin-top: 4px;
  color: #f4fbff;
  font-size: 24px;
}

.monitor-main__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 12px;
}

.monitor-main__button {
  height: 42px;
  padding: 0 18px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #58abff 0%, #338ff2 100%);
  box-shadow: 0 14px 24px rgba(49, 124, 216, 0.24);
}

.monitor-main__button--alt {
  color: #bfe5ff;
  border: 1px solid rgba(98, 186, 255, 0.34);
  background: rgba(9, 36, 60, 0.74);
  box-shadow: 0 14px 24px rgba(7, 25, 43, 0.18);
}

.monitor-main__button--alt:hover,
.monitor-main__button--alt:focus {
  color: #e8f7ff;
  border-color: rgba(120, 210, 255, 0.48);
  background: rgba(11, 46, 76, 0.9);
}

.monitor-main__legend {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  color: #cae5ff;
  font-size: 13px;
}

.legend {
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-right: 8px;
  border-radius: 4px;
  vertical-align: middle;
}

.legend--safe {
  background: rgba(35, 223, 114, 0.2);
  border: 1px solid #22d86d;
}

.legend--danger {
  background: rgba(255, 93, 115, 0.18);
  border: 1px solid #ff5d73;
}

.monitor-canvas {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid rgba(104, 194, 255, 0.16);
  background: #030c15;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.24);
}

.monitor-canvas img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.monitor-canvas::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.18)),
    linear-gradient(transparent 96%, rgba(111, 224, 255, 0.06) 100%);
  pointer-events: none;
}

.monitor-canvas__scan {
  position: absolute;
  left: 0;
  right: 0;
  top: -10%;
  height: 18%;
  background: linear-gradient(to bottom, rgba(0, 215, 255, 0), rgba(0, 215, 255, 0.18), rgba(0, 215, 255, 0));
  mix-blend-mode: screen;
  animation: sweep 5.2s linear infinite;
}

.monitor-box {
  position: absolute;
  border-radius: 14px;
  border: 2px solid;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.monitor-box--safe {
  border-color: #22d86d;
  background: rgba(35, 223, 114, 0.08);
}

.monitor-box--danger {
  border-color: #ff5d73;
  background: rgba(255, 93, 115, 0.12);
}

.monitor-box__label {
  position: absolute;
  left: 0;
  top: -32px;
  padding: 6px 10px;
  border-radius: 10px;
  background: rgba(5, 17, 29, 0.84);
  color: #f6fbff;
  font-size: 12px;
  white-space: nowrap;
}

@keyframes sweep {
  0% {
    transform: translateY(-60%);
  }

  100% {
    transform: translateY(580%);
  }
}

</style>

