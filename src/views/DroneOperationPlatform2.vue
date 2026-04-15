<template>
  <div class="smart-platform">
    <div class="smart-platform__bg">
      <span class="smart-platform__grid"></span>
      <span class="smart-platform__beam smart-platform__beam--top"></span>
      <span class="smart-platform__beam smart-platform__beam--bottom"></span>
      <span class="smart-platform__road smart-platform__road--main"></span>
      <span class="smart-platform__road smart-platform__road--alt"></span>
    </div>

    <header class="uav-platform__header">
      <dv-decoration-10 class="uav-platform__line" />
      <div class="uav-platform__title-row">
        <dv-decoration-8 class="uav-platform__wing" :color="decorationColor" />
        <div class="uav-platform__title">
          <span>智慧工地无人机操作平台</span>
          <dv-decoration-6
              class="uav-platform__title-decoration"
              :reverse="true"
              :color="['#50e3c2', '#67a1e5']"
          />
        </div>
        <dv-decoration-8
            class="uav-platform__wing"
            :reverse="true"
            :color="decorationColor"
        />
      </div>
      <dv-decoration-10 class="uav-platform__line uav-platform__line--reverse" />
    </header>

    <main class="smart-layout">
      <div style="grid-column: 1">
        <section class="panel panel--flight">
          <div class="panel-frame">
            <div class="section-kicker">
              <span class="section-kicker__title">{{ flightPanel.sectionTitle }}</span>
              <div class="section-kicker__tags section-kicker__tags--flight">
                <span v-for="tag in flightPanel.tags" :key="tag" class="section-kicker__tag section-kicker__tag--flight">{{ tag }}</span>
              </div>
            </div>

            <div class="info-top">
              <div class="device-card device-card--drone">
                <svg viewBox="0 0 180 110" class="device-card__drone-graphic" aria-hidden="true">
                  <defs>
                    <linearGradient id="drone-body" x1="0" x2="1">
                      <stop offset="0%" stop-color="rgba(239,248,255,0.98)" />
                      <stop offset="100%" stop-color="rgba(149,174,189,0.74)" />
                    </linearGradient>
                  </defs>
                  <g fill="none" stroke="rgba(200,246,255,0.84)" stroke-width="3">
                    <path d="M42 42 L78 50" />
                    <path d="M100 50 L138 38" />
                    <path d="M54 74 L88 58" />
                    <path d="M94 58 L130 78" />
                  </g>
                  <g fill="#d9f4ff" opacity="0.92">
                    <ellipse cx="32" cy="38" rx="12" ry="6" transform="rotate(-18 32 38)" />
                    <ellipse cx="148" cy="34" rx="12" ry="6" transform="rotate(22 148 34)" />
                    <ellipse cx="40" cy="82" rx="12" ry="6" transform="rotate(-12 40 82)" />
                    <ellipse cx="144" cy="86" rx="12" ry="6" transform="rotate(18 144 86)" />
                  </g>
                  <g fill="#9cdfff" opacity="0.42">
                    <circle cx="32" cy="38" r="14" />
                    <circle cx="148" cy="34" r="14" />
                    <circle cx="40" cy="82" r="14" />
                    <circle cx="144" cy="86" r="14" />
                  </g>
                  <path d="M70 30 L106 28 L118 44 L102 62 L70 58 L62 42 Z" fill="url(#drone-body)" />
                  <path d="M72 36 L98 34 L106 46 L96 58 L74 56 L68 45 Z" fill="rgba(130,160,180,0.56)" />
                  <path d="M88 58 L98 74 L82 77 Z" fill="rgba(215,239,255,0.88)" />
                  <circle cx="86" cy="47" r="3" fill="rgba(68, 214, 255, 0.88)" />
                  <path d="M102 44 L122 46" stroke="rgba(227,246,255,0.7)" stroke-width="2" />
                </svg>
                <strong class="device-card__nameplate">{{ flightPanel.deviceName }}</strong>
              </div>

              <div class="metric-grid metric-grid--flight">
                <div v-for="metric in flightPanel.metrics" :key="metric.label" class="metric-item metric-item--flight">
                  <span class="metric-item__label">{{ metric.label }}</span>
                  <strong>{{ metric.value }}</strong>
                </div>
              </div>
            </div>

            <div class="stat-grid">
              <div v-for="item in flightPanel.stats" :key="item.label" class="stat-item">
                <span>{{ item.label }}</span>
                <strong>{{ item.value }}</strong>
              </div>
            </div>

            <div class="progress-head progress-head--flight">
              <span class="pill-label pill-label--flight">{{ flightPanel.progressLabel }}</span>
              <span>{{ flightPanel.progressText }}</span>
            </div>
            <div class="progress-bar progress-bar--flight">
              <span class="progress-bar__fill" :style="{ width: `${flightPanel.progress}%` }"></span>
            </div>
          </div>
        </section>

        <section class="panel panel--station">
          <div class="panel-frame">
            <div class="section-kicker">
              <span class="section-kicker__title">{{ stationPanel.sectionTitle }}</span>
              <div class="section-kicker__tags section-kicker__tags--flight">
                <span v-for="tag in stationPanel.tags" :key="tag" class="section-kicker__tag section-kicker__tag--flight">{{ tag }}</span>
              </div>
            </div>

            <div class="info-top">
              <div class="device-card device-card--station">
                <svg viewBox="0 0 150 150" class="station-device__svg" aria-hidden="true">
                  <defs>
                    <linearGradient id="station-shell" x1="0%" x2="100%">
                      <stop offset="0%" stop-color="rgba(246, 251, 255, 0.95)" />
                      <stop offset="100%" stop-color="rgba(164, 208, 230, 0.88)" />
                    </linearGradient>
                  </defs>
                  <rect x="48" y="18" width="54" height="92" rx="14" fill="url(#station-shell)" />
                  <rect x="60" y="36" width="30" height="30" rx="8" fill="rgba(29, 46, 66, 0.9)" />
                  <rect x="68" y="8" width="12" height="18" rx="6" fill="rgba(218, 247, 255, 0.85)" />
                  <rect x="66" y="0" width="16" height="12" rx="4" fill="rgba(166, 219, 242, 0.88)" />
                  <path d="M58 84 L92 84 L98 100 L52 100 Z" fill="rgba(123, 219, 255, 0.54)" />
                  <path d="M69 111 L82 111 L88 132 L62 132 Z" fill="rgba(212, 235, 244, 0.86)" />
                  <path d="M75 66 L75 100" stroke="rgba(108, 210, 248, 0.46)" stroke-width="3" />
                  <ellipse cx="75" cy="138" rx="28" ry="6" fill="rgba(90, 193, 246, 0.24)" />
                </svg>
                <strong class="device-card__nameplate">{{ stationPanel.deviceName }}</strong>
              </div>

              <div class="metric-grid metric-grid--flight">
                <div v-for="metric in stationPanel.metrics" :key="metric.label" class="metric-item metric-item--flight">
                  <span class="metric-item__label">{{ metric.label }}</span>
                  <strong>{{ metric.value }}</strong>
                </div>
              </div>
            </div>

            <div class="stat-grid stat-grid--compact">
              <div v-for="item in stationPanel.stats" :key="item.label" class="stat-item">
                <span>{{ item.label }}</span>
                <strong>{{ item.value }}</strong>
              </div>
            </div>

            <div class="progress-head progress-head--flight">
              <span class="pill-label pill-label--flight">{{ stationPanel.progressLabel }}</span>
              <span>{{ stationPanel.progressText }}</span>
            </div>
            <div class="progress-bar progress-bar--flight">
              <span class="progress-bar__fill" :style="{ width: `${stationPanel.progress}%` }"></span>
            </div>
          </div>
        </section>
      </div>
      <div style="grid-column: 2">
        <section class="panel panel--video">
          <div class="panel-frame panel-frame--video">
            <div class="video-head">
              <div class="video-head__group">
                <span class="video-head__tag">无人机</span>
                <span class="video-head__tag">{{ videoTime }}</span>
              </div>
              <div class="video-head__group">
                <span class="video-head__tag video-head__tag--icon">⊕</span>
                <span class="video-head__tag video-head__tag--icon">×</span>
              </div>
            </div>

            <div class="video-stage">
              <img :src="sitePanorama" alt="智慧工地主监控画面">
              <span class="video-stage__scan"></span>
              <span class="video-stage__marker"></span>
            </div>
          </div>
        </section>
        <div class="control-panels">
          <div class="control-panels__item" style="margin-left: 50px; margin-right: 25px">
            <section class="panel panel--camera-control">
              <div class="panel-frame panel-frame--control">
                <div class="control-panel__header">
                  <span class="control-panel__title">无人机镜头</span>
                  <span class="control-panel__line"></span>
                </div>

                <div class="control-layout">
                  <div class="mode-list">
                    <button
                        v-for="mode in cameraModes"
                        :key="mode"
                        class="mode-list__item"
                        :class="{ 'is-active': activeCameraMode === mode }"
                        @click="activeCameraMode = mode"
                    >
                      {{ mode }}
                    </button>
                  </div>

                  <div class="control-pad">
                    <span class="control-pad__ring-glow"></span>
                    <span class="control-pad__center"></span>
                    <span class="control-pad__key control-pad__key--up"><img :src="padIcons.up" alt=""></span>
                    <span class="control-pad__key control-pad__key--right"><img :src="padIcons.right" alt=""></span>
                    <span class="control-pad__key control-pad__key--down"><img :src="padIcons.down" alt=""></span>
                    <span class="control-pad__key control-pad__key--left"><img :src="padIcons.left" alt=""></span>
                  </div>

                  <div class="button-grid">
                    <button
                        v-for="(button, index) in cameraButtons"
                        :key="button.label"
                        class="metal-button"
                        :class="[`is-${button.state || 'default'}`]"
                        @click="handleAction(button.label)"
                    >
                      <span class="metal-button__text">{{ button.label }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <div class="control-panels__item" style="margin-left: 25px; margin-right: 50px">
            <section class="panel panel--route-control">
              <div class="panel-frame panel-frame--control">
                <div class="control-panel__header">
                  <span class="control-panel__title">无人机控制台</span>
                  <span class="control-panel__line"></span>
                </div>

                <div class="route-layout">
                  <div class="route-icons">
                    <div v-for="(item, index) in routeIcons" :key="item.label" class="route-icons__item">
                    <span class="route-icons__icon">
                      <img :src="routeIconAssets[index]" :alt="item.label">
                    </span>
                      <small>{{ item.label }}</small>
                    </div>
                  </div>

                  <div class="control-pad control-pad--route">
                    <span class="control-pad__ring-glow"></span>
                    <span class="control-pad__center"></span>
                    <span class="control-pad__key control-pad__key--up"><img :src="padIcons.up" alt=""></span>
                    <span class="control-pad__key control-pad__key--right"><img :src="padIcons.right" alt=""></span>
                    <span class="control-pad__key control-pad__key--down"><img :src="padIcons.down" alt=""></span>
                    <span class="control-pad__key control-pad__key--left"><img :src="padIcons.left" alt=""></span>
                  </div>

                  <div class="button-grid">
                    <button
                        v-for="(button, index) in routeButtons"
                        :key="button.label"
                        class="metal-button"
                        :class="[`is-${button.state || 'default'}`]"
                        @click="handleAction(button.label)"
                    >
                      <span class="metal-button__text">{{ button.label }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <div style="grid-column: 3">
        <section class="panel panel--task">
          <div class="panel-frame panel-frame--compact panel-frame--task">
            <div class="task-topline">
              <span class="task-topline__title">{{ taskPanel.title }}</span>
              <span class="task-topline__chevrons">≪≪</span>
            </div>

            <div class="task-status">
              <div class="task-status__lead">
                <div class="task-status__state">{{ taskPanel.status }}</div>

                <div class="task-status__podium">
                  <svg class="task-status__icon-svg" viewBox="0 0 64 88" aria-hidden="true">
                    <rect x="18" y="8" width="28" height="38" rx="3" fill="rgba(232, 245, 252, 0.96)" />
                    <rect x="22" y="14" width="20" height="4" rx="2" fill="rgba(46, 81, 108, 0.92)" />
                    <rect x="22" y="22" width="20" height="4" rx="2" fill="rgba(46, 81, 108, 0.72)" />
                    <rect x="22" y="30" width="14" height="4" rx="2" fill="rgba(46, 81, 108, 0.56)" />
                    <ellipse cx="32" cy="64" rx="24" ry="8" fill="rgba(74, 216, 255, 0.2)" />
                  </svg>
                  <div class="task-status__ring"></div>
                </div>

                <div class="task-status__elapsed">{{ taskPanel.elapsed }}</div>
                <div class="task-status__task-name">{{ taskPanel.name }}</div>
              </div>

              <div class="task-gauge">
                <svg class="task-gauge__svg" viewBox="0 0 180 132" aria-hidden="true">
                  <path
                    class="task-gauge__track"
                    :d="taskGaugePath"
                    fill="none"
                    pathLength="100"
                  />
                  <path
                    class="task-gauge__progress"
                    :d="taskGaugePath"
                    fill="none"
                    pathLength="100"
                    :stroke-dasharray="`${taskGaugeProgress} 100`"
                  />

                  <g class="task-gauge__marks">
                    <template v-for="item in taskGaugeMarks">
                      <circle
                        :key="`${item.value}-dot`"
                        :cx="item.dotX"
                        :cy="item.dotY"
                        r="1.8"
                      />
                      <text
                        :key="`${item.value}-label`"
                        :x="item.labelX"
                        :y="item.labelY"
                      >
                        {{ item.value }}
                      </text>
                    </template>
                  </g>

                  <line
                    class="task-gauge__needle"
                    :x1="taskGaugeNeedle.x1"
                    :y1="taskGaugeNeedle.y1"
                    :x2="taskGaugeNeedle.x2"
                    :y2="taskGaugeNeedle.y2"
                  />
                  <circle class="task-gauge__pivot" cx="90" cy="110" r="5" />
                </svg>
                <div class="task-gauge__value">{{ taskPanel.gauge }}%</div>
              </div>
            </div>

            <div class="task-status__route">{{ taskPanel.route }}</div>
          </div>
        </section>

        <section class="panel panel--map" style="margin-top: 20px">
          <div class="panel-frame">
            <div class="map-head">
              <span>视图区</span>
              <div class="map-tabs">
                <button
                    v-for="tab in mapTabs"
                    :key="tab"
                    class="map-tabs__item"
                    :class="{ 'is-active': activeMapTab === tab }"
                    @click="activeMapTab = tab"
                >
                  {{ tab }}
                </button>
              </div>
            </div>

            <div class="map-stage">
              <img :src="mapPreview" alt="路线地图">
              <span class="map-stage__route"></span>
              <span class="map-stage__marker"></span>
              <span class="map-stage__label">地面站</span>
            </div>
          </div>
        </section>
        <section class="panel panel--right-bottom" style="margin-top: 20px">
          <div class="panel-frame panel-frame--control">
            <div class="switch-group" v-for="group in switchGroups" :key="group.title">
              <span class="switch-group__title">{{ group.title }}</span>
              <div class="switch-group__buttons">
                <button
                    v-for="button in group.options"
                    :key="button.label"
                    class="metal-button metal-button--small"
                    :class="[`is-${button.state || 'default'}`]"
                    @click="handleAction(button.label)"
                >
                  {{ button.label }}
                </button>
              </div>
            </div>

            <div class="footer-actions">
              <button
                  v-for="(button, index) in footerButtons"
                  :key="button.label"
                  class="metal-button"
                  :class="[`is-${button.state || 'default'}`]"
                  @click="handleAction(button.label)"
              >
              <span class="metal-button__icon">
                <img :src="footerButtonIcons[index]" :alt="button.label">
              </span>
                <span class="metal-button__text">{{ button.label }}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import monitorData from '@/assets/data/monitor.json'
import mapPreview from '@/assets/images/detect/航拍2.png'
import sitePanorama from '@/assets/images/detect/航拍图.png'
import navigationIcon from '@/assets/images/operation-platform/icons/navigation.svg'
import homeIcon from '@/assets/images/operation-platform/icons/home.svg'
import cameraIcon from '@/assets/images/operation-platform/icons/camera.svg'
import crosshairIcon from '@/assets/images/operation-platform/icons/crosshair.svg'
import videoIcon from '@/assets/images/operation-platform/icons/video.svg'
import sendIcon from '@/assets/images/operation-platform/icons/send.svg'
import pauseCircleIcon from '@/assets/images/operation-platform/icons/pause-circle.svg'
import micIcon from '@/assets/images/operation-platform/icons/mic.svg'
import radioIcon from '@/assets/images/operation-platform/icons/radio.svg'
import arrowUpIcon from '@/assets/images/operation-platform/icons/arrow-up.svg'
import arrowRightIcon from '@/assets/images/operation-platform/icons/arrow-right.svg'
import arrowDownIcon from '@/assets/images/operation-platform/icons/arrow-down.svg'
import arrowLeftIcon from '@/assets/images/operation-platform/icons/arrow-left.svg'

const TASK_GAUGE_PATH = 'M22 110 A68 68 0 0 1 158 110'

const TASK_GAUGE_MARKS = [
  { value: 0, dotX: 22, dotY: 110, labelX: 12, labelY: 113 },
  { value: 20, dotX: 30, dotY: 74, labelX: 18, labelY: 67 },
  { value: 40, dotX: 58, dotY: 32, labelX: 44, labelY: 24 },
  { value: 60, dotX: 122, dotY: 32, labelX: 116, labelY: 24 },
  { value: 80, dotX: 150, dotY: 74, labelX: 146, labelY: 67 },
  { value: 100, dotX: 158, dotY: 110, labelX: 142, labelY: 113 }
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

const getTaskGaugeNeedle = (value) => {
  const progress = clamp(Number(value) || 0, 0, 100)
  const angle = 180 - progress * 1.8
  const radius = 34
  const centerX = 90
  const centerY = 110
  const angleRad = (angle * Math.PI) / 180

  return {
    x1: centerX,
    y1: centerY,
    x2: Number((centerX + Math.cos(angleRad) * radius).toFixed(1)),
    y2: Number((centerY - Math.sin(angleRad) * radius).toFixed(1))
  }
}

export default {
  name: 'DroneOperationPlatform2View',
  data () {
    return {
      mapPreview,
      sitePanorama,
      navigationIcon,
      homeIcon,
      cameraIcon,
      cameraButtonIcons: [crosshairIcon, arrowDownIcon, videoIcon, cameraIcon],
      padIcons: {
        up: arrowUpIcon,
        right: arrowRightIcon,
        down: arrowDownIcon,
        left: arrowLeftIcon
      },
      routeIconAssets: [arrowLeftIcon, arrowRightIcon, arrowUpIcon, arrowDownIcon],
      routeButtonIcons: [pauseCircleIcon, sendIcon, homeIcon, crosshairIcon],
      footerButtonIcons: [micIcon, radioIcon],
      decorationColor: ['#568aea', '#000000'],
      stats: monitorData.stats,
      events: monitorData.events,
      activeMapTab: '地图',
      activeCameraMode: '广角',
      mapTabs: ['机场', '地图'],
      cameraModes: ['广角', '变焦', '红外', 'AI'],
      cameraButtons: [
        { label: '回正' },
        { label: '向下' },
        { label: '录像', state: 'active' },
        { label: '拍照', state: 'warning' }
      ],
      routeIcons: [
        { label: '左旋', icon: '⟲' },
        { label: '右旋', icon: '⟳' },
        { label: '上升', icon: '↗' },
        { label: '下降', icon: '↘' }
      ],
      routeButtons: [
        { label: '暂停' },
        { label: '继续', state: 'active' },
        { label: '返航', state: 'warning' },
        { label: '悬停' }
      ],
      switchGroups: [
        { title: '灯光', options: [{ label: '关闭' }, { label: '常亮', state: 'active' }, { label: '爆闪' }] },
        { title: '语音', options: [{ label: '广播', state: 'active' }, { label: '文字播报' }] }
      ],
      footerButtons: [
        { label: '喊话', state: 'active' },
        { label: '停止', state: 'warning' }
      ]
    }
  },
  computed: {
    weather () {
      return {
        condition: '晴天',
        windSpeed: `${this.stats.windSpeed} m/s`,
        temperature: '35.8°C',
        user: 'adminPC',
        location: '智慧工地主作业区 · 基坑巡检航线'
      }
    },
    videoTime () {
      return '2026-04-07 11:58:24'
    },
    flightPanel () {
      return {
        sectionTitle: '航线飞行',
        tags: ['飞行速度', '链路质量'],
        deviceName: '无人机',
        metrics: [
          { label: '飞行速度', value: `${this.stats.speed.toFixed(1)} m/s` },
          { label: '巡航高度', value: `${this.stats.altitude} m` },
          { label: '链路模式', value: '4G 融合' },
          { label: '定位卫星', value: '31 GPS' },
          { label: '风速', value: `${this.stats.windSpeed.toFixed(1)} m/s` },
          { label: '剩余续航', value: this.stats.flightTime }
        ],
        stats: [
          { label: '上传质量', value: '100 %' },
          { label: '下传质量', value: '100 %' },
          { label: '机场距离', value: '0.10 m' },
          { label: '累计里程', value: '121.31 km' },
          { label: '存储容量', value: '20.76G / 29G' },
          { label: '图传信号', value: this.stats.signal }
        ],
        progress: this.stats.battery,
        progressLabel: '电量状态',
        progressText: `${this.stats.battery}%`
      }
    },
    stationPanel () {
      return {
        sectionTitle: '工作中',
        tags: ['站点状态', '环境回传'],
        deviceName: '机场拾取点',
        metrics: [
          { label: '风速', value: `${this.stats.windSpeed.toFixed(1)} m/s` },
          { label: '室外温度', value: '35.8 °C' },
          { label: '室内温度', value: '40.1 °C' },
          { label: '天气', value: '晴天' },
          { label: '在场人数', value: `${this.stats.personCount} 人` },
          { label: '告警数量', value: `${this.stats.helmetViolations} 条` }
        ],
        stats: [
          { label: '设备状态', value: '在线' },
          { label: '任务数', value: '1554' },
          { label: '图片数', value: '0' },
          { label: '网络速率', value: '1180.6 kb/s' }
        ],
        progress: 92,
        progressLabel: '设备在线',
        progressText: '92%'
      }
    },
    taskPanel () {
      return {
        title: '任务详情',
        status: '执行中',
        elapsed: '01:45',
        name: '基坑主通道与塔吊半径联动巡检',
        gauge: 67,
        route: `当前巡检覆盖东侧入口、基坑边坡与主作业面，已识别安全帽告警 ${this.stats.helmetViolations} 条`
      }
    },
    taskGaugePath () {
      return TASK_GAUGE_PATH
    },
    taskGaugeMarks () {
      return TASK_GAUGE_MARKS
    },
    taskGaugeProgress () {
      return clamp(this.taskPanel.gauge, 0, 100)
    },
    taskGaugeNeedle () {
      return getTaskGaugeNeedle(this.taskPanel.gauge)
    }
  },
  methods: {
    handleAction (label) {
      this.$message.success(`已触发${label}操作`)
    }
  }
}
</script>

<style scoped>
.smart-platform {
  --cyan: #4fe3ff;
  --panel-line: rgba(82, 183, 228, 0.18);
  min-height: 100vh;
  position: relative;
  padding: 0 16px 18px;
  overflow-x: hidden;
  color: #f1fbff;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background:
      radial-gradient(circle at 50% 0%, rgba(35, 120, 178, 0.22), transparent 30%),
      radial-gradient(circle at 18% 22%, rgba(26, 72, 96, 0.22), transparent 20%),
      radial-gradient(circle at 84% 30%, rgba(25, 71, 100, 0.16), transparent 18%),
      linear-gradient(180deg, #040c14 0%, #01060b 100%);
}

.smart-platform * {
  box-sizing: border-box;
}

.smart-platform button {
  font: inherit;
}

.smart-platform__bg,
.uav-platform__header,
.smart-layout {
  position: relative;
  z-index: 1;
}

.smart-platform__bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
      linear-gradient(90deg, rgba(3, 10, 18, 0.88), transparent 14%, transparent 86%, rgba(3, 10, 18, 0.84)),
      linear-gradient(180deg, rgba(2, 8, 14, 0.78), transparent 18%, transparent 78%, rgba(2, 7, 13, 0.82));
  pointer-events: none;
}

.smart-platform__grid,
.smart-platform__beam,
.smart-platform__road {
  position: absolute;
  pointer-events: none;
}

.smart-platform__grid {
  inset: 0;
  background-image:
      linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.012) 1px, transparent 1px);
  background-size: 4px 4px, 84px 84px;
  opacity: 0.12;
}

.smart-platform__beam {
  left: 50%;
  width: 1000px;
  height: 220px;
  transform: translateX(-50%);
  background: radial-gradient(circle at center, rgba(43, 164, 232, 0.16), transparent 70%);
  filter: blur(8px);
}

.smart-platform__beam--top {
  top: -90px;
}

.smart-platform__beam--bottom {
  bottom: -110px;
}

.smart-platform__road {
  border: 2px solid rgba(255, 255, 255, 0.08);
  border-radius: 999px;
  opacity: 0.22;
}

.smart-platform__road--main {
  left: 52%;
  top: 18%;
  width: 860px;
  height: 180px;
  transform: translateX(-4%) rotate(-12deg);
}

.smart-platform__road--alt {
  left: 18%;
  top: 76%;
  width: 760px;
  height: 120px;
  transform: rotate(8deg);
}

.uav-platform__header,
.uav-platform__content {
  position: relative;
  z-index: 1;
}

.uav-platform__header {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 10px;
  width: min(100%, 1880px);
  margin: 14px auto 0;
}

.uav-platform__line {
  flex: 1 1 0;
  max-width: 33.3%;
  height: 5px;
  margin-top: 14px;
  opacity: 0.92;
}

.uav-platform__line--reverse {
  transform: rotateY(180deg);
}

.uav-platform__title-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  gap: 2px;
}

.uav-platform__wing {
  width: 200px;
  height: 50px;
}

.uav-platform__wing :deep(svg) {
  filter: drop-shadow(0 0 10px rgba(80, 169, 255, 0.16));
  opacity: 0.92;
}

.uav-platform__title {
  position: relative;
  width: min(500px, 40vw);
  height: 58px;
  text-align: center;
}

.uav-platform__title::before {
  content: '';
  position: absolute;
  inset: 4px 0 10px;
  background:
      linear-gradient(180deg, rgba(46, 113, 220, 0.24), rgba(8, 30, 68, 0.14)),
      linear-gradient(90deg, rgba(13, 28, 53, 0.36), rgba(14, 42, 88, 0.82), rgba(13, 28, 53, 0.36));
  clip-path: polygon(28px 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 28px 100%, 0 50%);
  box-shadow:
      inset 0 0 0 1px rgba(96, 177, 255, 0.18),
      inset 0 14px 24px rgba(98, 174, 255, 0.12),
      0 8px 18px rgba(2, 10, 28, 0.18);
}

.uav-platform__title::after {
  content: '';
  position: absolute;
  left: 12%;
  right: 12%;
  top: 6px;
  height: 2px;
  background: linear-gradient(90deg, rgba(0, 214, 255, 0), rgba(108, 233, 255, 0.94), rgba(0, 214, 255, 0));
  box-shadow: 0 0 10px rgba(79, 227, 255, 0.24);
}

.uav-platform__title span {
  position: absolute;
  display: block;
  z-index: 1;
  left: 50%;
  bottom: 12px;
  transform: translateX(-50%);
  color: #f5fbff;
  font-size: clamp(22px, 1.55vw, 25px);
  font-weight: 700;
  letter-spacing: 0.12em;
  white-space: nowrap;
  text-shadow:
      0 0 14px rgba(79, 227, 255, 0.16),
      0 3px 12px rgba(0, 0, 0, 0.24);
}


.uav-platform__content {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr) 320px;
  grid-template-areas:
    'drone screen task'
    'details console console';
  gap: 14px;
  margin-top: 18px;
}


.uav-platform__title-decoration {
  position: absolute;
  z-index: 1;
  left: 50%;
  bottom: -18px;
  width: 240px;
  height: 10px;
  transform: translateX(-50%);
  filter: drop-shadow(0 0 8px rgba(79, 227, 255, 0.22));
}

.smart-layout {
  display: grid;
  grid-template-columns: 364px minmax(620px, 1fr) 286px;
  gap: 18px;
  max-width: 1880px;
  margin: 0 auto;
  padding-top: 28px;
  align-items: start;
}

.panel { align-self: start; }

.panel-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  padding: 12px 14px 14px;
  overflow: hidden;
  background:
      linear-gradient(180deg, rgba(42, 108, 166, 0.08), transparent 14%),
      linear-gradient(180deg, rgba(6, 20, 35, 0.36), rgba(4, 14, 26, 0.12));
  border: 1px solid rgba(82, 183, 228, 0.18);
  box-shadow:
      inset 0 0 0 1px rgba(136, 223, 255, 0.03),
      inset 0 0 24px rgba(24, 88, 128, 0.08),
      0 0 18px rgba(10, 56, 88, 0.08);
  clip-path: polygon(
      16px 0,
      calc(100% - 16px) 0,
      100% 14px,
      100% calc(100% - 18px),
      calc(100% - 16px) 100%,
      10px 100%,
      0 calc(100% - 14px),
      0 14px
  );
  backdrop-filter: blur(1px);
}

.panel-frame::before {
  content: "";
  position: absolute;
  inset: 7px;
  border: 1px solid rgba(74, 154, 195, 0.12);
  pointer-events: none;
  clip-path: polygon(
      11px 0,
      calc(100% - 11px) 0,
      100% 10px,
      100% calc(100% - 14px),
      calc(100% - 14px) 100%,
      9px 100%,
      0 calc(100% - 10px),
      0 10px
  );
}

.panel-frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background:
      linear-gradient(90deg, transparent 0, rgba(89, 201, 255, 0.05) 50%, transparent 100%),
      linear-gradient(180deg, rgba(117, 234, 255, 0.05), transparent 24%),
      repeating-linear-gradient(
          180deg,
          transparent 0,
          transparent 6px,
          rgba(255, 255, 255, 0.009) 7px,
          transparent 8px
      );
  pointer-events: none;
}

.panel--flight .panel-frame {
  min-height: 474px;
}

.panel--station .panel-frame {
  margin-top: 20px;
  min-height: 328px;
}

.panel--video .panel-frame {
  width: auto;
  margin-left: 50px;
  margin-right: 50px;
  margin-bottom: 20px;
  min-height: 458px;
  padding: 12px;
  text-align: center;
}


.panel--task .panel-frame {
  min-height: 274px;
}

.panel-frame--task {
  padding-top: 14px;
  background:
      radial-gradient(circle at 78% 50%, rgba(42, 148, 214, 0.12), transparent 34%),
      radial-gradient(circle at 26% 16%, rgba(63, 209, 255, 0.1), transparent 28%),
      linear-gradient(180deg, rgba(26, 74, 112, 0.12), transparent 16%),
      linear-gradient(180deg, rgba(5, 20, 35, 0.42), rgba(4, 15, 28, 0.18));
}

.panel-frame--task::after {
  background:
      radial-gradient(circle at 76% 54%, rgba(79, 227, 255, 0.08), transparent 24%),
      linear-gradient(90deg, transparent 0, rgba(89, 201, 255, 0.04) 50%, transparent 100%),
      linear-gradient(180deg, rgba(117, 234, 255, 0.04), transparent 24%),
      repeating-linear-gradient(
          180deg,
          transparent 0,
          transparent 6px,
          rgba(255, 255, 255, 0.009) 7px,
          transparent 8px
      );
}

.panel--map .panel-frame {
  min-height: 322px;
}

.panel--camera-control .panel-frame,
.panel--route-control .panel-frame,
.panel--right-bottom .panel-frame {
  min-height: 164px;
}


.panel-frame--compact,
.panel-frame--control {
  background: linear-gradient(180deg, rgba(26, 74, 112, 0.08), transparent 16%), linear-gradient(180deg, rgba(5, 20, 35, 0.3), rgba(4, 15, 28, 0.1));
}

.section-kicker,
.progress-head,
.task-topline,
.map-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-topline {
  justify-content: space-between;
  margin-bottom: 8px;
}

.task-topline__title {
  color: rgba(236, 247, 255, 0.86);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.task-topline__chevrons {
  color: rgba(114, 229, 255, 0.84);
  letter-spacing: -2px;
  font-size: 16px;
  text-shadow: 0 0 12px rgba(79, 227, 255, 0.22);
}

.section-kicker {
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.panel--flight .section-kicker {
  justify-content: flex-start;
  gap: 16px;
}

.panel--station .section-kicker {
  justify-content: flex-start;
  gap: 16px;
}

.section-kicker__title {
  color: #ffc858;
  font-size: 17px;
  font-weight: 900;
}

.section-kicker__title--light {
  color: #f1fbff;
}

.section-kicker__tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

.section-kicker__tags--flight {
  justify-content: flex-start;
  gap: 14px;
  padding-top: 2px;
}

.section-kicker__tag,
.pill-label,
.video-head__tag,
.map-tabs__item {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 12px;
  border: 1px solid rgba(95, 194, 232, 0.28);
  background:
      linear-gradient(180deg, rgba(24, 72, 112, 0.48), rgba(6, 29, 48, 0.72)),
      rgba(5, 33, 51, 0.78);
  color: rgba(209, 245, 255, 0.9);
  font-size: 11px;
  font-weight: 700;
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}

.section-kicker__tag::before {
  content: '';
  width: 0;
  height: 0;
  margin-right: 7px;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid rgba(129, 238, 255, 0.9);
  filter: drop-shadow(0 0 5px rgba(79, 227, 255, 0.36));
}

.section-kicker__tag--flight {
  min-height: auto;
  padding: 0;
  border: none;
  background: none;
  clip-path: none;
  color: rgba(214, 241, 252, 0.72);
  font-size: 11px;
  font-weight: 700;
}

.section-kicker__tag--flight::before {
  margin-right: 6px;
  border-top-width: 3px;
  border-bottom-width: 3px;
  border-left-width: 5px;
}

.info-top {
  display: grid;
  grid-template-columns: 132px 1fr;
  gap: 16px;
  margin-bottom: 14px;
}

.device-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 154px;
  padding: 14px 12px 18px;
  border: 1px solid rgba(96, 211, 255, 0.18);
  border-radius: 18px;
  background:
      radial-gradient(circle at 50% 18%, rgba(52, 142, 222, 0.18), transparent 42%),
      linear-gradient(180deg, rgba(12, 44, 73, 0.52), rgba(5, 18, 33, 0.56));
  box-shadow:
      inset 0 0 0 1px rgba(130, 221, 255, 0.04),
      inset 0 -16px 30px rgba(2, 10, 18, 0.2);
}

.device-card img {
  width: 42px;
  height: 42px;
  filter: invert(88%) sepia(10%) saturate(999%) hue-rotate(163deg) brightness(110%) contrast(100%);
}

.device-card--drone img {
  display: none;
}

.device-card--drone {
  padding-top: 10px;
  padding-bottom: 14px;
  background:
      radial-gradient(circle at 50% 24%, rgba(57, 143, 217, 0.12), transparent 40%),
      linear-gradient(180deg, rgba(10, 28, 48, 0.06), rgba(4, 15, 29, 0.02));
  border-color: transparent;
  box-shadow: none;
}

.device-card__drone-graphic {
  width: 124px;
  height: 84px;
  margin-top: 4px;
  filter: drop-shadow(0 0 16px rgba(85, 214, 255, 0.16));
}

.device-card--station img {
  display: none;
}

.device-card--station {
  padding-top: 10px;
  padding-bottom: 14px;
  background:
      radial-gradient(circle at 50% 24%, rgba(57, 143, 217, 0.12), transparent 40%),
      linear-gradient(180deg, rgba(10, 28, 48, 0.06), rgba(4, 15, 29, 0.02));
  border-color: transparent;
  box-shadow: none;
}

.station-device__svg {
  width: 112px;
  height: 112px;
  margin-top: -2px;
  filter: drop-shadow(0 0 16px rgba(85, 214, 255, 0.16));
}

.device-card strong {
  position: relative;
  z-index: 1;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.device-card__nameplate {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 108px;
  height: 32px;
  margin-top: 2px;
  border-radius: 999px;
  border: 1px solid rgba(80, 184, 243, 0.36);
  background:
      linear-gradient(180deg, rgba(15, 49, 84, 0.92), rgba(7, 31, 57, 0.94)),
      rgba(6, 24, 41, 0.9);
  color: rgba(235, 248, 255, 0.9);
  box-shadow:
      inset 0 0 0 1px rgba(134, 214, 255, 0.05),
      inset 0 -6px 12px rgba(2, 9, 17, 0.22);
}

.metric-grid,
.stat-grid,
.button-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
}

.metric-item,
.stat-item {
  position: relative;
  min-height: 44px;
  padding: 0 0 8px 14px;
  border-bottom: 1px solid rgba(106, 183, 225, 0.16);
}

.metric-item::before,
.stat-item::before {
  content: '';
  position: absolute;
  left: 1px;
  top: 8px;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: rgba(88, 226, 255, 0.86);
  box-shadow: 0 0 10px rgba(79, 227, 255, 0.64);
}

.metric-item::before {
  display: none;
}

.metric-item__label,
.stat-item span {
  display: block;
  color: rgba(220, 243, 255, 0.72);
  font-size: 12px;
}

.metric-item__label {
  position: relative;
  padding-left: 12px;
  margin-bottom: 6px;
}

.metric-item__label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 4px;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid rgba(129, 238, 255, 0.92);
  filter: drop-shadow(0 0 5px rgba(79, 227, 255, 0.4));
}

.metric-item strong,
.stat-item strong {
  color: #f1fbff;
  font-size: 14px;
  font-weight: 700;
}

.metric-item--flight {
  min-height: 50px;
  padding-left: 0;
}

.metric-item--flight strong {
  font-size: 17px;
  letter-spacing: 0.02em;
}

.stat-grid {
  margin-bottom: 14px;
}

.progress-head {
  justify-content: space-between;
  margin-bottom: 6px;
  color: rgba(220, 243, 255, 0.76);
  font-size: 11px;
}

.progress-head--flight {
  align-items: center;
  margin-bottom: 8px;
}

.progress-head--flight > span:last-child {
  color: rgba(221, 244, 255, 0.78);
  font-size: 12px;
  font-weight: 700;
}

.progress-bar {
  position: relative;
  height: 15px;
  overflow: hidden;
  border-radius: 999px;
  border: 1px solid rgba(95, 184, 228, 0.28);
  background: linear-gradient(180deg, rgba(22, 49, 68, 0.72), rgba(11, 28, 42, 0.92));
}

.progress-bar__fill {
  position: absolute;
  inset: 0 auto 0 0;
  border-radius: inherit;
  background: linear-gradient(90deg, rgba(36, 154, 214, 0.8), rgba(74, 235, 255, 0.94) 68%, rgba(143, 214, 255, 0.58));
}

.pill-label--flight {
  min-height: 24px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(90, 184, 238, 0.28);
  background:
      linear-gradient(180deg, rgba(18, 55, 90, 0.84), rgba(7, 27, 50, 0.92)),
      rgba(5, 33, 51, 0.88);
  color: #dff8ff;
  clip-path: none;
  box-shadow: inset 0 0 0 1px rgba(125, 214, 255, 0.04);
}

.progress-bar--flight {
  height: 16px;
  border-color: rgba(79, 181, 238, 0.3);
  background:
      linear-gradient(180deg, rgba(20, 46, 68, 0.86), rgba(8, 24, 39, 0.94)),
      rgba(5, 17, 29, 0.96);
  box-shadow:
      inset 0 0 0 1px rgba(127, 218, 255, 0.05),
      inset 0 4px 12px rgba(0, 0, 0, 0.16);
}

.panel--flight .progress-bar__fill {
  top: 1px;
  bottom: 1px;
  left: 1px;
  border-radius: 999px;
  background:
      linear-gradient(90deg, rgba(41, 140, 214, 0.86), rgba(77, 234, 255, 0.92) 72%, rgba(165, 225, 255, 0.72));
  box-shadow: 0 0 10px rgba(79, 227, 255, 0.18);
}

.video-head {
  display: none;
}

.video-head__group {
  display: flex;
  gap: 8px;
}

.video-head__tag--icon {
  min-width: 32px;
  justify-content: center;
}

.video-stage,
.map-stage {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(95, 207, 244, 0.18);
  background: rgba(4, 21, 38, 0.86);
}

.video-stage {
  min-height: 430px;
  aspect-ratio: 16 / 10;
  box-shadow:
      inset 0 0 0 1px rgba(154, 224, 255, 0.06),
      0 0 0 1px rgba(32, 83, 122, 0.12);
}

.video-stage::before {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(129, 216, 255, 0.1);
  pointer-events: none;
}

.video-stage img,
.map-stage img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.video-stage__scan {
  position: absolute;
  left: 0;
  right: 0;
  top: -10%;
  height: 18%;
  background: linear-gradient(to bottom, rgba(0, 215, 255, 0), rgba(0, 215, 255, 0.18), rgba(0, 215, 255, 0));
  mix-blend-mode: screen;
  animation: smartSweep 5.2s linear infinite;
}

.video-stage__marker,
.map-stage__marker {
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--cyan);
  box-shadow: 0 0 16px rgba(92, 227, 255, 0.6);
}

.video-stage__marker {
  left: 50%;
  top: 24%;
  margin-left: -8px;
}

.map-head {
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 800;
}

.map-tabs {
  display: flex;
  gap: 6px;
}

.map-tabs__item.is-active {
  color: var(--cyan);
  border-color: rgba(91, 208, 245, 0.42);
}

.map-stage {
  height: 320px;
}

.map-stage img {
  filter: saturate(0.72) brightness(0.74);
}

.map-stage__route {
  position: absolute;
  left: 14%;
  top: 56%;
  width: 70%;
  height: 3px;
  background: linear-gradient(90deg, rgba(103, 236, 255, 0.16), rgba(103, 236, 255, 0.96));
  transform: rotate(-30deg);
}

.map-stage__marker {
  right: 62px;
  top: 124px;
}

.map-stage__label {
  position: absolute;
  left: 14px;
  top: 14px;
  padding: 4px 8px;
  background: rgba(99, 126, 98, 0.56);
  font-size: 10px;
  font-weight: 700;
}

.task-status,
.control-layout,
.route-layout {
  display: grid;
  align-items: center;
}

.task-status {
  grid-template-columns: minmax(0, 1fr) 126px;
  gap: 10px;
  align-items: start;
}

.task-status__lead {
  min-width: 0;
}

.task-status__state {
  margin-bottom: 8px;
  color: var(--cyan);
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 1px;
  text-shadow: 0 0 16px rgba(79, 227, 255, 0.2);
}

.task-status__podium {
  position: relative;
  width: 76px;
  height: 92px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  background:
      radial-gradient(circle at center, rgba(54, 182, 255, 0.18), transparent 72%),
      rgba(6, 25, 46, 0.38);
  border-radius: 12px;
}

.task-status__podium::before {
  content: '';
  position: absolute;
  inset: 8px 10px 16px;
  border: 1px solid rgba(110, 219, 255, 0.08);
  border-radius: 10px;
  pointer-events: none;
}

.task-status__icon-svg {
  position: relative;
  z-index: 1;
  width: 42px;
  height: 58px;
  filter: drop-shadow(0 0 12px rgba(95, 227, 255, 0.18));
}

.task-status__ring {
  position: absolute;
  left: 50%;
  bottom: 11px;
  width: 56px;
  height: 12px;
  margin-left: -28px;
  border-radius: 999px;
  border: 1px solid rgba(85, 220, 255, 0.44);
  background:
      radial-gradient(circle at center, rgba(62, 206, 255, 0.28), rgba(17, 91, 144, 0.18) 70%, transparent 100%);
  box-shadow: 0 0 16px rgba(61, 218, 255, 0.14);
}

.task-status__elapsed {
  margin-bottom: 6px;
  color: #f6fbff;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: 0.02em;
}

.task-status__task-name {
  color: rgba(229, 247, 255, 0.84);
  font-size: 11px;
  line-height: 1.45;
  min-height: 32px;
}

.task-status__route {
  margin-top: 8px;
  color: rgba(226, 245, 255, 0.8);
  font-size: 11px;
  line-height: 1.45;
}

.task-gauge {
  position: relative;
  display: grid;
  place-items: center;
  align-self: center;
  padding-top: 12px;
}

.task-gauge__svg {
  width: 126px;
  height: 92px;
  overflow: visible;
  filter: drop-shadow(0 0 10px rgba(79, 227, 255, 0.08));
}

.task-gauge__track,
.task-gauge__progress {
  stroke-width: 8;
  stroke-linecap: round;
}

.task-gauge__track {
  stroke: rgba(244, 248, 252, 0.88);
}

.task-gauge__progress {
  stroke: rgba(79, 227, 255, 0.8);
}

.task-gauge__marks circle {
  fill: rgba(229, 245, 255, 0.78);
}

.task-gauge__marks text {
  fill: rgba(229, 245, 255, 0.76);
  font-size: 8px;
  font-weight: 700;
}

.task-gauge__needle {
  stroke: rgba(79, 227, 255, 0.92);
  stroke-width: 4;
  stroke-linecap: round;
}

.task-gauge__pivot {
  fill: rgba(79, 227, 255, 0.96);
  stroke: rgba(9, 28, 48, 0.92);
  stroke-width: 2;
}

.task-gauge__value {
  position: absolute;
  left: 50%;
  bottom: 14px;
  transform: translateX(-50%);
  color: #eaf8ff;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.control-panels {
  display: flex;
  gap: 16px;
  margin-top: 18px;
}

.control-panels__item {
  flex: 1 1 0;
  min-width: 0;
}

.control-panel__header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 12px;
}

.control-panel__title {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 16px 0 12px;
  color: #f2fbff;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.05em;
  white-space: nowrap;
  background:
      linear-gradient(90deg, rgba(53, 144, 210, 0.38), rgba(17, 53, 83, 0.18)),
      rgba(6, 27, 46, 0.24);
  clip-path: polygon(0 100%, 10px 0, 100% 0, calc(100% - 14px) 100%);
}

.control-panel__line {
  flex: 1 1 auto;
  height: 5px;
  background:
      linear-gradient(90deg, rgba(74, 226, 255, 0.72), rgba(74, 226, 255, 0.18) 42%, rgba(74, 226, 255, 0));
  box-shadow: 0 0 12px rgba(79, 227, 255, 0.14);
  clip-path: polygon(0 50%, 12px 0, 100% 0, calc(100% - 18px) 100%, 0 100%);
}

.control-layout {
  grid-template-columns: 60px minmax(140px, 1fr) 132px;
  gap: 16px;
  min-height: 158px;
}

.route-layout {
  grid-template-columns: 88px minmax(140px, 1fr) 132px;
  gap: 16px;
  min-height: 158px;
}

.mode-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-self: center;
}

.mode-list__item {
  position: relative;
  height: 28px;
  border: none;
  border-bottom: 1px solid rgba(86, 184, 228, 0.18);
  background: none;
  color: rgba(208, 234, 244, 0.74);
  font-size: 12px;
  font-weight: 700;
  padding-left: 10px;
  text-align: left;
  letter-spacing: 0.02em;
}

.mode-list__item.is-active {
  color: var(--cyan);
  border-bottom-color: transparent;
  background:
      linear-gradient(90deg, rgba(27, 108, 166, 0.48), rgba(8, 30, 48, 0.08)),
      rgba(7, 30, 50, 0.22);
  box-shadow: inset 0 0 16px rgba(63, 155, 196, 0.12);
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
}

.mode-list__item.is-active::before {
  content: '';
  position: absolute;
  left: 6px;
  top: 50%;
  width: 3px;
  height: 14px;
  margin-top: -7px;
  border-radius: 999px;
  background: var(--cyan);
  box-shadow: 0 0 8px rgba(79, 227, 255, 0.34);
}

.control-pad {
  position: relative;
  width: 122px;
  height: 122px;
  margin: 0 auto;
  border-radius: 999px;
  border: 1px solid rgba(91, 210, 244, 0.24);
  background:
      radial-gradient(circle at center, rgba(31, 136, 174, 0.16), rgba(7, 26, 42, 0.84) 62%),
      rgba(4, 19, 33, 0.92);
  box-shadow:
      inset 0 0 24px rgba(55, 137, 166, 0.12),
      0 0 18px rgba(64, 201, 255, 0.06);
}

.control-pad::before {
  content: '';
  position: absolute;
  inset: 14px;
  border-radius: inherit;
  border: 1px solid rgba(91, 210, 244, 0.1);
}

.control-pad__ring-glow {
  position: absolute;
  inset: -12px;
  border-radius: inherit;
  border: 1px solid rgba(87, 189, 236, 0.14);
  opacity: 0.45;
}

.control-pad__center {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  border-radius: 999px;
  background: radial-gradient(circle at 38% 38%, #67efff, #19b8df 72%, #0c7fb0);
  box-shadow: 0 0 16px rgba(82, 229, 255, 0.42);
}

.control-pad__key {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
}

.control-pad__key img {
  width: 14px;
  height: 14px;
  filter: invert(89%) sepia(13%) saturate(1080%) hue-rotate(154deg) brightness(103%) contrast(100%);
}

.control-pad__key--up { left: 50%; top: 10px; margin-left: -9px; }
.control-pad__key--right { right: 10px; top: 50%; margin-top: -9px; }
.control-pad__key--down { left: 50%; bottom: 10px; margin-left: -9px; }
.control-pad__key--left { left: 10px; top: 50%; margin-top: -9px; }

.control-pad__axis {
  position: absolute;
  color: rgba(223, 244, 255, 0.84);
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.control-pad__axis--up { left: 50%; top: 10px; margin-left: -5px; }
.control-pad__axis--right { right: 24px; top: 50%; margin-top: -6px; }
.control-pad__axis--down { left: 50%; bottom: 10px; margin-left: -5px; }
.control-pad__axis--left { left: 24px; top: 50%; margin-top: -6px; }

.route-icons {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 10px;
  align-content: center;
  justify-items: center;
}

.route-icons__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  color: rgba(210, 236, 248, 0.72);
}

.route-icons__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid rgba(95, 210, 244, 0.24);
  background:
      radial-gradient(circle at center, rgba(46, 144, 183, 0.16), rgba(7, 19, 31, 0.9) 68%),
      rgba(4, 18, 31, 0.9);
}

.route-icons__icon img {
  width: 14px;
  height: 14px;
  filter: invert(89%) sepia(13%) saturate(1080%) hue-rotate(154deg) brightness(103%) contrast(100%);
}

.route-icons__item small {
  font-size: 10px;
  line-height: 1;
}

.metal-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 52px;
  min-height: 34px;
  padding: 6px 10px;
  border: 1px solid rgba(170, 205, 227, 0.3);
  border-radius: 4px;
  background: linear-gradient(180deg, rgba(225, 233, 242, 0.36), rgba(92, 105, 120, 0.86) 34%, rgba(44, 52, 62, 0.94) 58%, rgba(26, 35, 46, 0.96));
  color: rgba(244, 248, 251, 0.94);
  font-size: 11px;
  font-weight: 700;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.26), inset 0 -8px 14px rgba(0, 0, 0, 0.32), 0 8px 14px rgba(0, 0, 0, 0.18);
  transition: box-shadow 0.18s ease, border-color 0.18s ease;
}

.panel--camera-control .button-grid,
.panel--route-control .button-grid {
  gap: 10px;
  align-self: center;
}

.panel--camera-control .metal-button,
.panel--route-control .metal-button {
  min-height: 42px;
  padding: 7px 12px;
  border-color: rgba(182, 214, 233, 0.34);
  background:
      linear-gradient(180deg, rgba(232, 239, 246, 0.44), rgba(120, 132, 145, 0.92) 34%, rgba(53, 61, 72, 0.96) 58%, rgba(28, 35, 43, 0.98)),
      rgba(28, 35, 43, 0.98);
  color: rgba(250, 252, 255, 0.96);
  box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.32),
      inset 0 -8px 14px rgba(0, 0, 0, 0.34),
      0 8px 16px rgba(0, 0, 0, 0.18);
}

.panel--camera-control .metal-button.is-warning,
.panel--route-control .metal-button.is-warning {
  border-color: rgba(255, 205, 132, 0.76);
}

.metal-button__icon {
  display: inline-flex;
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
}

.metal-button__icon img {
  width: 100%;
  height: 100%;
  filter: invert(96%) sepia(10%) saturate(256%) hue-rotate(156deg) brightness(110%) contrast(100%);
}

.metal-button__text {
  line-height: 1;
}

.metal-button:hover {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 0 18px rgba(62, 155, 214, 0.16), 0 10px 18px rgba(0, 0, 0, 0.24);
}

.metal-button--small {
  min-width: 62px;
  min-height: 26px;
  font-size: 10px;
}

.metal-button.is-active {
  border-color: rgba(116, 230, 255, 0.58);
}

.metal-button.is-warning {
  border-color: rgba(255, 194, 115, 0.64);
  color: #fff4dd;
}

.switch-group {
  display: grid;
  grid-template-columns: 42px 1fr;
  gap: 8px;
  align-items: center;
}

.switch-group + .switch-group {
  margin-top: 10px;
}

.switch-group__title {
  position: relative;
  padding-left: 10px;
  color: var(--cyan);
  font-size: 12px;
  font-weight: 800;
}

.switch-group__title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 5px;
  height: 5px;
  margin-top: -3px;
  border-radius: 999px;
  background: var(--cyan);
}

.switch-group__buttons,
.footer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.footer-actions {
  margin-top: 12px;
}

@keyframes smartSweep {
  0% { transform: translateY(-60%); }
  100% { transform: translateY(580%); }
}

@media (max-width: 1380px) {
  .smart-layout {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .panel--flight { grid-column: 1; grid-row: 1; }
  .panel--task { grid-column: 2; grid-row: 1; }
  .panel--video { grid-column: 1 / -1; grid-row: 2; }
  .panel--camera-control { grid-column: 1; grid-row: 3; }
  .panel--route-control { grid-column: 2; grid-row: 3; }
  .panel--right-bottom { grid-column: 1 / -1; grid-row: 4; }
  .panel--station { grid-column: 1; grid-row: 5; }
  .panel--map { grid-column: 2; grid-row: 5; }

  .control-panels {
    flex-direction: column;
  }
}

@media (max-width: 980px) {
  .smart-platform {
    padding-left: 10px;
    padding-right: 10px;
  }

  .uav-platform__title-row {
    width: 100%;
  }

  .uav-platform__wing {
    display: none;
  }

  .uav-platform__line {
    width: min(18%, 120px);
  }

  .smart-layout {
    grid-template-columns: 1fr;
  }

  .panel--flight,
  .panel--station,
  .panel--video,
  .panel--task,
  .panel--map,
  .panel--camera-control,
  .panel--route-control,
  .panel--right-bottom {
    grid-column: 1;
  }

  .panel--flight { grid-row: 1; }
  .panel--task { grid-row: 2; }
  .panel--video { grid-row: 3; }
  .panel--camera-control { grid-row: 4; }
  .panel--route-control { grid-row: 5; }
  .panel--right-bottom { grid-row: 6; }
  .panel--station { grid-row: 7; }
  .panel--map { grid-row: 8; }

  .info-top,
  .task-status,
  .control-layout,
  .route-layout {
    grid-template-columns: 1fr;
  }

  .control-panel__line {
    display: none;
  }
}

@media (max-width: 640px) {
  .uav-platform__title {
    width: min(100%, 320px);
    height: 48px;
  }

  .uav-platform__title span {
    font-size: 20px;
    letter-spacing: 0.04em;
    bottom: 8px;
  }

  .uav-platform__title-decoration {
    bottom: -16px;
    width: 180px;
  }

  .metric-grid,
  .stat-grid,
  .button-grid {
    grid-template-columns: 1fr;
  }
}
</style>
