<template>
  <div class="smart-drone-screen" :style="{ backgroundImage: `url(${pageBg})` }">
    <div class="smart-drone-screen__overlay"></div>
    <div class="smart-drone-screen__grid"></div>

    <div class="smart-drone-screen__viewport" :style="viewportStyle">
    <header class="screen-header">
      <div class="screen-header__title-shell">
        <dv-decoration-10 class="screen-header__line" />
        <div class="screen-header__title-row">
          <dv-decoration-8 class="screen-header__wing" :color="headerDecorationColors" />
          <div class="screen-header__title">
            <span>智慧工地无人机智能巡检监管平台</span>
            <dv-decoration-6
                class="screen-header__title-decoration"
                :reverse="true"
                :color="['#61e6ff', '#2f84ff']"
            />
          </div>
          <dv-decoration-8
              class="screen-header__wing"
              :reverse="true"
              :color="headerDecorationColors"
          />
        </div>
        <dv-decoration-10 class="screen-header__line screen-header__line--reverse" />
      </div>
    </header>

    <main class="screen-dashboard">
      <section class="screen-panel screen-panel--overview">
        <dv-border-box-12 :color="panelColors">
          <div class="panel-shell panel-shell--overview">
            <div class="panel-title">
              <span class="panel-title__bar"></span>
              <strong>巡检总览</strong>
            </div>

            <div class="overview-meta">
              <p><span>项目名称：</span><strong>{{ projectInfo.name }}</strong></p>
              <p><span>当前班次：</span><strong>{{ projectInfo.shift }}</strong></p>
            </div>

            <div class="overview-grid">
              <article
                  v-for="item in overviewMetrics"
                  :key="item.label"
                  class="overview-card"
              >
                <div class="overview-card__icon">
                  <img :src="item.icon" :alt="item.label">
                </div>
                <div class="overview-card__content">
                  <span>{{ item.label }}</span>
                  <strong>{{ item.value }}</strong>
                </div>
              </article>
            </div>

            <div class="overview-anomaly">
              <div class="overview-anomaly__icon">
                <img :src="overviewAnomalyIcon" alt="异常统计">
              </div>
              <div class="overview-anomaly__grid">
                <div
                    v-for="item in overviewAnomalies"
                    :key="item.label"
                    class="overview-anomaly__item"
                    :class="{ 'overview-anomaly__item--full': item.full }"
                >
                  <span>{{ item.label }}</span>
                  <strong>{{ item.value }}</strong>
                </div>
              </div>
            </div>

            <div class="overview-status">
              <div
                  v-for="item in overviewStates"
                  :key="item.label"
                  class="overview-status__item"
              >
                <img :src="item.icon" :alt="item.label">
                <span>{{ item.label }}：</span>
                <strong>{{ item.value }}</strong>
              </div>
            </div>
          </div>
        </dv-border-box-12>
      </section>

      <section class="screen-panel screen-panel--monitor">
        <dv-border-box-13 :color="highlightPanelColors">
          <div class="panel-shell panel-shell--monitor">
            <div class="panel-title">
              <span class="panel-title__bar"></span>
              <strong>实时巡检监控</strong>
            </div>

            <div class="monitor-stage">
              <img :src="sitePanorama" alt="工地巡检监控画面">
              <span class="monitor-stage__corner monitor-stage__corner--tl"></span>
              <span class="monitor-stage__corner monitor-stage__corner--tr"></span>
              <span class="monitor-stage__corner monitor-stage__corner--bl"></span>
              <span class="monitor-stage__corner monitor-stage__corner--br"></span>

              <div class="monitor-stage__stats">
                <p>无人机编号：{{ liveMonitor.id }}</p>
                <p>飞行高度：{{ liveMonitor.altitude }}</p>
                <p>速度：{{ liveMonitor.speed }}</p>
                <p>电量：{{ liveMonitor.battery }}%</p>
                <p>信号：{{ liveMonitor.signal }}</p>
              </div>

              <div class="monitor-stage__alert">
                <span>最新识别告警：</span>
                <strong>{{ latestAlert.title }}</strong>
                <small>{{ latestAlert.drone }}</small>
              </div>

              <div
                  v-for="item in monitorMarkers"
                  :key="item.label"
                  class="monitor-marker"
                  :class="`monitor-marker--${item.type}`"
                  :style="{
                  left: item.left,
                  top: item.top,
                  width: item.width,
                  height: item.height
                }"
              >
                <span class="monitor-marker__label">{{ item.label }}</span>
              </div>

              <div class="monitor-stage__summary">
                <span>当前任务：{{ taskInfo.name }}</span>
                <span>当前区域：{{ taskInfo.zone }}</span>
                <span>任务进度：{{ taskInfo.progress }}%</span>
              </div>
            </div>

            <div class="monitor-actions">
              <button
                  v-for="item in monitorActions"
                  :key="item"
                  type="button"
                  class="monitor-actions__button"
                  @click="handleMonitorAction(item)"
              >
                {{ item }}
              </button>
            </div>
          </div>
        </dv-border-box-13>
      </section>

      <div class="screen-panel-group screen-panel-group--right">
        <section class="screen-panel screen-panel--status">
          <dv-border-box-12 :color="panelColors">
            <div class="panel-shell panel-shell--status">
              <div class="panel-title">
                <span class="panel-title__bar"></span>
                <strong>无人机状态</strong>
              </div>
              <div class="panel-part">
                <div class="status-head">
                  <div class="status-head__row">
                    <span class="status-head__item">编号：{{ liveMonitor.id }}</span>
                    <span class="status-head__item">状态：<strong class="status-head__online">{{ liveMonitor.status }}</strong></span>
                  </div>
                  <div class="status-head__task">
                    当前任务：<strong>{{ taskInfo.name }}</strong>
                  </div>
                </div>

                <div class="status-main">
                  <div class="status-circle">
                    <div class="status-circle__outer" :style="batteryCircleStyle">
                      <div class="status-circle__inner">
                        <span>电量</span>
                        <strong>{{ liveMonitor.battery }}%</strong>
                      </div>
                    </div>
                  </div>

                  <div class="status-battery">
                    <span class="status-battery__tip">能源</span>
                    <div class="status-battery__shell">
                      <div class="status-battery__fill" :style="batteryBarStyle"></div>
                    </div>
                  </div>

                  <div class="status-telemetry">
                    <div class="status-telemetry__row">
                      <span>速度：</span>
                      <strong>{{ liveMonitor.speed }}</strong>
                    </div>
                    <div class="status-telemetry__row status-telemetry__row--signal">
                      <span>信号：</span>
                      <div class="status-telemetry__signal">
                        <strong>{{ liveMonitor.signal }}</strong>
                        <div class="status-signal">
                          <i
                              v-for="bar in signalBars"
                              :key="bar"
                              :class="{ 'is-active': bar <= liveMonitor.signalStrength }"
                          ></i>
                        </div>
                      </div>
                    </div>
                    <div class="status-telemetry__row">
                      <span>GPS：</span>
                      <strong>{{ liveMonitor.gps }}</strong>
                    </div>
                  </div>
                </div>

                <div class="status-footer">
                  <span>高度：<strong>{{ liveMonitor.altitude }}</strong></span>
                  <span>预计续航：<strong>{{ liveMonitor.flightTime }}</strong></span>
                </div>
              </div>
            </div>
          </dv-border-box-12>
        </section>

        <section class="screen-panel screen-panel--warning">
          <dv-border-box-12 :color="panelColors">
            <div class="panel-shell panel-shell--warning">
              <div class="panel-title panel-title--between">
                <div class="panel-title__main">
                  <span class="panel-title__bar"></span>
                  <strong>实时告警</strong>
                </div>
                <div class="warning-panel__more" aria-hidden="true">
                  <svg viewBox="0 0 24 16">
                    <path d="M4 2 10 8 4 14M12 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
              </div>

              <div class="warning-list">
                <article
                    v-for="item in warningList"
                    :key="item.id"
                    class="warning-item"
                    :class="`warning-item--${item.levelType}`"
                >
                  <div class="warning-item__content">
                    <div class="warning-item__headline">
                      <span class="warning-item__time">
                        <i></i>
                        {{ item.time }}
                      </span>
                      <span class="warning-item__title">
                        <em class="warning-item__tag">[{{ item.tag }}]</em>
                        <strong>{{ item.area }}</strong>
                      </span>
                    </div>
                    <p class="warning-item__drone">
                      <span>{{ item.drone }}</span>
                      <strong>[{{ item.level }}]</strong>
                    </p>
                  </div>
                  <div class="warning-item__thumb">
                    <img :src="item.thumbnail" :alt="item.area">
                  </div>
                </article>
              </div>
            </div>
          </dv-border-box-12>
        </section>
      </div>

      <section class="screen-panel screen-panel--abnormal">
        <dv-border-box-12 :color="panelColors">
          <div class="panel-shell panel-shell--abnormal">
            <div class="panel-title">
              <span class="panel-title__bar"></span>
              <strong>异常类型分布</strong>
            </div>

            <div class="abnormal-orbit">
              <div ref="abnormalChart" class="chart-shell__canvas chart-shell__canvas--donut"></div>
              <div class="abnormal-orbit__center">
                <span>今日总数：<strong>27</strong></span>
                <small>较昨日：<em>+12%</em></small>
              </div>
              <div
                  v-for="item in abnormalTypes"
                  :key="item.name"
                  class="abnormal-callout"
                  :class="`abnormal-callout--${item.position}`"
              >
                <strong class="abnormal-callout__name">{{ item.name }}</strong>
                <small class="abnormal-callout__delta">较昨日：<em>{{ item.delta }}</em></small>
              </div>
            </div>
          </div>
        </dv-border-box-12>
      </section>

      <section class="screen-panel screen-panel--progress">
        <dv-border-box-12 :color="panelColors">
          <div class="panel-shell panel-shell--progress">
            <div class="panel-title">
              <span class="panel-title__bar"></span>
              <strong>任务执行进度</strong>
            </div>

            <div class="task-card">
              <div class="task-card__headline">
                <span class="task-card__tag">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 4.5h10v11H5z" fill="none" stroke="currentColor" stroke-width="1.8" />
                    <path d="M7.5 8h5M7.5 11h3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                  </svg>
                </span>
                <span class="task-card__label">任务名称：</span>
                <strong>{{ taskInfo.name }}</strong>
              </div>

              <div class="task-card__meta-line">
                <div class="task-card__info">
                  <span class="task-card__icon">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 17s4.5-4.5 4.5-8A4.5 4.5 0 1 0 5.5 9c0 3.5 4.5 8 4.5 8Z" fill="none" stroke="currentColor" stroke-width="1.8" />
                      <circle cx="10" cy="9" r="1.8" fill="currentColor" />
                    </svg>
                  </span>
                  <span class="task-card__label">区域：</span>
                  <strong class="task-card__value task-card__value--compact">{{ taskInfo.zone }}</strong>
                </div>
                <div class="task-card__info task-card__info--status">
                  <span class="task-card__icon">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="m10 3 6.2 10.8H3.8L10 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
                      <path d="M10 7.3v3.4M10 13.2h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    </svg>
                  </span>
                  <span class="task-card__label">状态：</span>
                  <strong class="task-card__value task-card__value--compact task-card__accent">{{ taskInfo.operationState }}</strong>
                </div>
              </div>

              <div class="task-card__body">
                <div class="task-card__schedule">
                  <div class="task-card__info">
                    <span class="task-card__icon">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.8" />
                        <path d="M10 6.3v4.2l2.7 1.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                    </span>
                    <span class="task-card__label">计划开始：</span>
                    <strong>{{ taskInfo.startTime }}</strong>
                  </div>
                  <div class="task-card__info">
                    <span class="task-card__icon task-card__icon--ghost"></span>
                    <span class="task-card__label">预计结束：</span>
                    <strong>{{ taskInfo.eta }}</strong>
                  </div>
                </div>

                <div class="task-card__progress">
                  <div class="task-card__progress-meta">
                    <span class="task-card__progress-title">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 6h11M4 10h8M4 14h13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                      </svg>
                      <span>进度：</span>
                    </span>
                    <strong>{{ taskInfo.progress }}%</strong>
                  </div>
                  <div class="task-card__bar">
                    <span :style="{ width: `${taskInfo.progress}%` }"></span>
                  </div>
                </div>
              </div>

              <div class="task-card__footer-line">
                <div class="task-card__info">
                  <span class="task-card__icon">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <circle cx="10" cy="7" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8" />
                      <path d="M5.2 15.2c1.2-2.2 3-3.3 4.8-3.3s3.6 1.1 4.8 3.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    </svg>
                  </span>
                  <span class="task-card__label">已巡点：</span>
                  <strong>{{ taskInfo.pointDone }} / 总点：{{ taskInfo.pointTotal }}</strong>
                </div>
                <div class="task-card__info task-card__info--final">
                  <span class="task-card__icon">
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.8" />
                      <path d="M10 6.5v3.8l2.4 1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </span>
                  <span class="task-card__label">状态：</span>
                  <strong class="task-card__state">{{ taskInfo.executionStatus }}</strong>
                </div>
              </div>
            </div>
          </div>
        </dv-border-box-12>
      </section>

      <section class="screen-panel screen-panel--risk">
        <dv-border-box-12 :color="panelColors">
          <div class="panel-shell panel-shell--risk">
            <div class="panel-title panel-title--between">
              <div class="panel-title__main">
                <span class="panel-title__bar"></span>
                <strong>区域风险排名</strong>
              </div>
            </div>

            <div class="risk-panel">
              <div class="risk-scale">
                <span>高</span>
                <span>中</span>
                <span>低</span>
              </div>
              <div ref="riskChart" class="chart-shell__canvas chart-shell__canvas--bar"></div>
            </div>
          </div>
        </dv-border-box-12>
      </section>

      <section class="screen-panel screen-panel--closure">
        <dv-border-box-12 :color="panelColors">
          <div class="panel-shell panel-shell--closure">
            <div class="panel-title">
              <span class="panel-title__bar"></span>
              <strong>告警处置闭环</strong>
            </div>

            <div class="closure-grid">
              <article
                  v-for="item in closureCards"
                  :key="item.label"
                  class="closure-card"
                  :class="`closure-card--${item.tone}`"
              >
                <span>{{ item.label }}</span>
                <strong>{{ item.value }}</strong>
              </article>
            </div>

            <div class="closure-detail">
              <div class="closure-detail__header">
                <span>最近处置记录</span>
                <strong>{{ closureInfo.actionType }}</strong>
              </div>

              <div class="closure-detail__record">
                <span>{{ closureInfo.operator }}</span>
                <strong>{{ closureInfo.ticket }}</strong>
                <em>{{ closureInfo.lastAction }}</em>
              </div>

              <div class="closure-detail__footer">
                <span>平均处理时长：<strong>{{ closureInfo.avgDuration }}</strong></span>
              </div>
            </div>
          </div>
        </dv-border-box-12>
      </section>
    </main>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts/core'
import { BarChart, PieChart } from 'echarts/charts'
import { GraphicComponent, GridComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

import monitorData from '@/assets/data/monitor.json'
import pageBg from '@/assets/images/operation-platform/pageBg.png'
import sitePanorama from '@/assets/images/detect/航拍图.png'
import mapPreview from '@/assets/images/detect/航拍2.png'
import overviewDroneIcon from '@/assets/images/operation-platform/overview-icons/drone.svg'
import overviewRouteIcon from '@/assets/images/operation-platform/overview-icons/route.svg'
import overviewTaskIcon from '@/assets/images/operation-platform/overview-icons/task.svg'
import overviewAlarmIcon from '@/assets/images/operation-platform/overview-icons/alarm.svg'
import overviewPendingIcon from '@/assets/images/operation-platform/overview-icons/pending.svg'
import overviewPieIcon from '@/assets/images/operation-platform/overview-icons/pie.svg'
import overviewHelmetIcon from '@/assets/images/operation-platform/overview-icons/helmet.svg'
import overviewVideoIcon from '@/assets/images/operation-platform/overview-icons/video.svg'
import overviewAiIcon from '@/assets/images/operation-platform/overview-icons/ai.svg'
import overviewWifiIcon from '@/assets/images/operation-platform/overview-icons/wifi.svg'
import overviewStorageIcon from '@/assets/images/operation-platform/overview-icons/storage.svg'

const SIGNAL_BARS = [1, 2, 3, 4, 5]
const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

echarts.use([BarChart, PieChart, GraphicComponent, GridComponent, TooltipComponent, CanvasRenderer])

export default {
  name: 'DroneOperationPlatformView',
  data () {
    return {
      pageBg,
      sitePanorama,
      panelColors: ['#4fe3ff', '#235cff'],
      highlightPanelColors: ['#66ecff', '#2b66ff'],
      headerDecorationColors: ['#61e6ff', '#276cff'],
      chartInstances: {},
      resizeFrame: null,
      screenScale: 1,
      signalBars: SIGNAL_BARS,
      stats: monitorData.stats,
      projectInfo: {
        name: 'XX智慧工地',
        shift: '白班'
      },
      liveMonitor: {
        id: 'Drone-02',
        status: '在线',
        altitude: '45m',
        speed: '3.5m/s',
        battery: 78,
        signal: '强',
        signalStrength: 4,
        gps: '锁定',
        flightTime: '15min'
      },
      latestAlert: {
        title: '未佩戴安全帽 | 施工作业区',
        drone: 'Drone-02'
      },
      overviewMetrics: [
        { label: '在线无人机数', value: '03', icon: overviewDroneIcon },
        { label: '今日巡检次数', value: '18', icon: overviewRouteIcon },
        { label: '执行中任务数', value: '01', icon: overviewTaskIcon },
        { label: '今日告警总数', value: '27', icon: overviewAlarmIcon },
        { label: '未处理告警数', value: '06', icon: overviewPendingIcon },
        { label: '告警处理率', value: '77.8%', icon: overviewPieIcon }
      ],
      overviewAnomalyIcon: overviewHelmetIcon,
      overviewAnomalies: [
        { label: '安全帽异常次数', value: '12' },
        { label: '禁烟异常次数', value: '08' },
        { label: '区域入侵异常次数', value: '07', full: true }
      ],
      overviewStates: [
        { label: '视频流', value: '正常', icon: overviewVideoIcon },
        { label: 'AI模型', value: '正常', icon: overviewAiIcon },
        { label: '通信状态', value: '良好', icon: overviewWifiIcon },
        { label: '存储状态', value: '充足', icon: overviewStorageIcon }
      ],
      monitorMarkers: [
        {
          label: '[未佩戴安全帽]',
          type: 'danger',
          left: '46%',
          top: '22%',
          width: '9%',
          height: '18%'
        },
        {
          label: '[吸烟行为]',
          type: 'warning',
          left: '63%',
          top: '29%',
          width: '9%',
          height: '14%'
        },
        {
          label: '[区域入侵]',
          type: 'danger',
          left: '20%',
          top: '48%',
          width: '11%',
          height: '15%'
        },
        {
          label: '[区域入侵]',
          type: 'danger',
          left: '77%',
          top: '54%',
          width: '9%',
          height: '13%'
        }
      ],
      monitorActions: ['预警视图', '地理视图', '全屏查看', '抓拍', '查看回放'],
      warningList: [
        {
          id: 1,
          time: '10:29',
          tag: '安全帽异常',
          area: '施工作业区',
          drone: 'Drone-02',
          level: '紧急',
          levelType: 'danger',
          thumbnail: mapPreview
        },
        {
          id: 2,
          time: '10:25',
          tag: '区域入侵',
          area: '基坑A区',
          drone: 'Drone-01',
          level: '高',
          levelType: 'warning',
          thumbnail: mapPreview
        },
        {
          id: 3,
          time: '10:21',
          tag: '噪声异常',
          area: '材料堆放区',
          drone: 'Drone-02',
          level: '中',
          levelType: 'info',
          thumbnail: mapPreview
        }
      ],
      abnormalTypes: [
        { name: '禁烟异常', value: 28, delta: '+13%', color: '#4c87ff', position: 'rt' },
        { name: '区域入侵', value: 22, delta: '+12%', color: '#33d0ff', position: 'rb' },
        { name: '噪声异常', value: 18, delta: '+12%', color: '#ff575f', position: 'lb' },
        { name: '安全帽异常', value: 32, delta: '+12%', color: '#ffbf47', position: 'lt' }
      ],
      taskInfo: {
        name: 'A区周界巡检',
        zone: '施工作业区, 材料库',
        operationState: '金属杆作业中',
        executionStatus: '执行中',
        startTime: '10:00',
        eta: '11:00',
        progress: 65,
        pointDone: '25',
        pointTotal: '38',
        handled: '08'
      },
      riskRanking: [
        { name: '施工作业区', value: 12 },
        { name: '材料堆放区', value: 8 },
        { name: '禁入区', value: 5 },
        { name: '生活区', value: 2 }
      ],
      closureCards: [
        { label: '待处理', value: '06', tone: 'default' },
        { label: '处理中', value: '03', tone: 'default' },
        { label: '已完成', value: '18', tone: 'default' },
        { label: '超时未处理', value: '01', tone: 'danger' }
      ],
      closureInfo: {
        actionType: '整改',
        operator: '王伟',
        lastAction: '整改完成',
        ticket: '2023-10-26 10:15',
        avgDuration: '25min'
      },
      mapPreview
    }
  },
  computed: {
    viewportStyle () {
      return {
        transform: `translate(-50%, -50%) scale(${this.screenScale})`
      }
    },
    batteryCircleStyle () {
      const degree = clamp(this.liveMonitor.battery, 0, 100) * 3.6

      return {
        background: `conic-gradient(#48e4ff 0deg ${degree}deg, rgba(123, 151, 201, 0.2) ${degree}deg 360deg)`
      }
    },
    batteryBarStyle () {
      return {
        height: `${clamp(this.liveMonitor.battery, 0, 100)}%`
      }
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.syncScreenScale()
      this.initCharts()
      window.addEventListener('resize', this.handleResize)
    })
  },
  beforeDestroy () {
    window.removeEventListener('resize', this.handleResize)

    if (this.resizeFrame) {
      window.cancelAnimationFrame(this.resizeFrame)
      this.resizeFrame = null
    }

    this.disposeCharts()
  },
  methods: {
    initCharts () {
      this.renderAbnormalChart()
      this.renderRiskChart()
    },
    getChartInstance (refName) {
      const chartDom = this.$refs[refName]

      if (!chartDom) {
        return null
      }

      if (!this.chartInstances[refName]) {
        this.chartInstances[refName] = echarts.init(chartDom)
      }

      return this.chartInstances[refName]
    },
    renderAbnormalChart () {
      const chart = this.getChartInstance('abnormalChart')

      if (!chart) {
        return
      }

      chart.setOption({
        animation: false,
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(4, 20, 38, 0.94)',
          borderColor: 'rgba(87, 206, 255, 0.32)',
          textStyle: {
            color: '#eaf7ff'
          }
        },
        series: [
          {
            type: 'pie',
            silent: true,
            radius: ['64%', '68%'],
            center: ['50%', '50%'],
            z: 1,
            label: {
              show: false
            },
            itemStyle: {
              color: 'rgba(110, 145, 193, 0.18)',
              shadowBlur: 16,
              shadowColor: 'rgba(65, 145, 255, 0.18)'
            },
            data: [{ value: 1 }]
          },
          {
            type: 'pie',
            silent: true,
            radius: ['40%', '43%'],
            center: ['50%', '50%'],
            z: 2,
            label: {
              show: false
            },
            itemStyle: {
              color: 'rgba(9, 24, 43, 0.96)',
              borderColor: 'rgba(93, 166, 255, 0.18)',
              borderWidth: 1,
              shadowBlur: 8,
              shadowColor: 'rgba(0, 0, 0, 0.22)'
            },
            data: [{ value: 1 }]
          },
          {
            type: 'pie',
            radius: ['46%', '60%'],
            center: ['50%', '50%'],
            startAngle: 90,
            clockwise: true,
            avoidLabelOverlap: false,
            z: 3,
            itemStyle: {
              borderColor: '#0a1830',
              borderWidth: 2,
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.2)'
            },
            label: {
              show: false
            },
            emphasis: {
              scale: false,
              itemStyle: {
                shadowBlur: 14,
                shadowColor: 'rgba(83, 232, 255, 0.2)'
              }
            },
            data: this.abnormalTypes.map((item) => ({
              value: item.value,
              name: item.name,
              itemStyle: {
                color: item.color
              }
            }))
          }
        ]
      })
    },
    renderRiskChart () {
      const chart = this.getChartInstance('riskChart')

      if (!chart) {
        return
      }

      chart.setOption({
        animation: false,
        grid: {
          top: 14,
          right: 28,
          bottom: 22,
          left: 138
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'none'
          },
          backgroundColor: 'rgba(4, 20, 38, 0.94)',
          borderColor: 'rgba(87, 206, 255, 0.32)',
          textStyle: {
            color: '#eaf7ff'
          }
        },
        xAxis: {
          type: 'value',
          min: 0,
          max: 13,
          interval: 3,
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            color: 'rgba(206, 226, 244, 0.72)',
            fontSize: 11,
            fontWeight: 600,
            margin: 10,
            hideOverlap: false
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(88, 159, 214, 0.16)',
              type: 'dashed'
            }
          }
        },
        yAxis: {
          type: 'category',
          inverse: true,
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          },
          axisLabel: {
            show: true,
            interval: 0,
            margin: 12,
            formatter: (value, index) => `{order|${index + 1}.} {name|${value}}`,
            rich: {
              order: {
                color: '#ffd37a',
                fontSize: 16,
                fontWeight: 700,
                width: 20,
                align: 'right'
              },
              name: {
                color: '#eef8ff',
                fontSize: 15,
                fontWeight: 700,
                padding: [0, 0, 0, 4]
              }
            }
          },
          data: this.riskRanking.map((item) => item.name)
        },
        series: [
          {
            type: 'bar',
            barWidth: 13,
            barGap: '-100%',
            silent: true,
            itemStyle: {
              color: 'rgba(32, 66, 116, 0.74)',
              borderRadius: [0, 7, 7, 0]
            },
            data: this.riskRanking.map(() => 12)
          },
          {
            type: 'bar',
            barWidth: 13,
            label: {
              show: true,
              position: 'right',
              distance: 6,
              color: '#eef8ff',
              fontSize: 12,
              fontWeight: 700,
              formatter: ({ value }) => `(${value})`
            },
            itemStyle: {
              borderRadius: [0, 7, 7, 0],
              shadowBlur: 10,
              shadowColor: 'rgba(95, 148, 255, 0.18)',
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#8fd9ff' },
                { offset: 0.42, color: '#a88cff' },
                { offset: 1, color: '#ff5a5f' }
              ])
            },
            data: this.riskRanking.map((item) => item.value)
          }
        ]
      })
    },
    resizeCharts () {
      Object.keys(this.chartInstances).forEach((key) => {
        const chart = this.chartInstances[key]

        if (chart) {
          chart.resize()
        }
      })
    },
    syncScreenScale () {
      const viewportWidth = window.innerWidth || DESIGN_WIDTH
      const viewportHeight = window.innerHeight || DESIGN_HEIGHT
      const nextScale = Math.min(viewportWidth / DESIGN_WIDTH, viewportHeight / DESIGN_HEIGHT)

      this.screenScale = Number(nextScale.toFixed(4))
      this.$nextTick(this.resizeCharts)
    },
    handleResize () {
      if (this.resizeFrame) {
        window.cancelAnimationFrame(this.resizeFrame)
      }

      this.resizeFrame = window.requestAnimationFrame(() => {
        this.resizeFrame = null
        this.syncScreenScale()
      })
    },
    disposeCharts () {
      Object.keys(this.chartInstances).forEach((key) => {
        const chart = this.chartInstances[key]

        if (chart) {
          chart.dispose()
        }
      })

      this.chartInstances = {}
    },
    handleMonitorAction (action) {
      this.$message.success(`已切换到${action}`)
    }
  }
}
</script>

<style scoped>
.smart-drone-screen {
  --screen-bg: #07111d;
  --cyan: #53e8ff;
  --text-main: #eef8ff;
  --text-soft: rgba(188, 219, 242, 0.78);
  position: relative;
  width: 100vw;
  height: 100vh;
  min-height: 100vh;
  overflow: hidden;
  background:
      radial-gradient(circle at top center, rgba(52, 117, 255, 0.2), transparent 30%),
      radial-gradient(circle at left center, rgba(34, 178, 255, 0.12), transparent 24%),
      linear-gradient(180deg, rgba(3, 8, 16, 0.82), rgba(3, 10, 18, 0.96)),
      var(--screen-bg);
  background-size: cover;
  background-position: center;
}

.smart-drone-screen__overlay,
.smart-drone-screen__grid {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.smart-drone-screen__overlay {
  background:
      linear-gradient(90deg, rgba(2, 7, 14, 0.9), transparent 12%, transparent 88%, rgba(2, 7, 14, 0.9)),
      linear-gradient(180deg, rgba(2, 7, 14, 0.84), transparent 14%, transparent 86%, rgba(2, 7, 14, 0.92));
}

.smart-drone-screen__grid {
  opacity: 0.12;
  background-image:
      linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 100% 40px, 40px 100%;
}

.smart-drone-screen__viewport {
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  width: 1920px;
  height: 1080px;
  padding: 12px 18px 20px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform-origin: center center;
}

.screen-header,
.screen-dashboard {
  position: relative;
  z-index: 1;
}

.screen-header {
  width: min(100%, 1880px);
  height: 88px;
  flex: 0 0 88px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px 10px;
}

.screen-header::before,
.screen-header::after {
  content: '';
  position: absolute;
  left: 50%;
  pointer-events: none;
  transform: translateX(-50%);
}

.screen-header::before {
  top: 2px;
  width: min(100%, 1560px);
  height: 74px;
  background:
      linear-gradient(180deg, rgba(27, 84, 153, 0.12), transparent 22%),
      linear-gradient(90deg, transparent, rgba(105, 220, 255, 0.08) 50%, transparent),
      linear-gradient(180deg, rgba(6, 20, 38, 0.38), rgba(5, 16, 30, 0.52));
  border: 1px solid rgba(101, 186, 255, 0.08);
  clip-path: polygon(18px 0, calc(100% - 18px) 0, 100% 50%, calc(100% - 18px) 100%, 18px 100%, 0 50%);
  opacity: 0.78;
}

.screen-header::after {
  bottom: 8px;
  width: min(96%, 1640px);
  height: 1px;
  background: linear-gradient(90deg, rgba(83, 232, 255, 0), rgba(83, 232, 255, 0.72), rgba(83, 232, 255, 0));
  box-shadow: 0 0 16px rgba(83, 232, 255, 0.24);
}

.screen-header__title-shell {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-width: 0;
}

.screen-header__line {
  flex: 1 1 0;
  max-width: none;
  min-width: 150px;
  height: 6px;
  opacity: 0.88;
  filter: drop-shadow(0 0 8px rgba(83, 232, 255, 0.18));
}

.screen-header__line--reverse {
  transform: rotateY(180deg);
}

.screen-header__title-row {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 1 1120px;
  gap: 10px;
  min-width: 0;
  width: min(1120px, 100%);
}

.screen-header__wing {
  width: clamp(124px, 9vw, 176px);
  height: 48px;
}

.screen-header__wing :deep(svg) {
  filter: drop-shadow(0 0 12px rgba(83, 232, 255, 0.2));
  opacity: 0.96;
}

.screen-header__title {
  position: relative;
  width: min(720px, 100%);
  height: 64px;
  text-align: center;
}

.screen-header__title::before {
  content: '';
  position: absolute;
  inset: 5px 0 9px;
  background:
      linear-gradient(180deg, rgba(27, 84, 153, 0.16), transparent 28%),
      linear-gradient(180deg, rgba(14, 39, 71, 0.86), rgba(8, 24, 43, 0.94)),
      rgba(8, 24, 43, 0.92);
  clip-path: polygon(38px 0, calc(100% - 38px) 0, 100% 50%, calc(100% - 38px) 100%, 38px 100%, 0 50%);
  box-shadow:
      inset 0 0 0 1px rgba(101, 186, 255, 0.16),
      inset 0 14px 22px rgba(68, 146, 255, 0.06),
      0 10px 24px rgba(2, 10, 28, 0.2);
}

.screen-header__title::after {
  content: '';
  position: absolute;
  left: 14%;
  right: 14%;
  top: 7px;
  height: 2px;
  background: linear-gradient(90deg, rgba(83, 232, 255, 0), rgba(90, 240, 255, 0.82), rgba(47, 132, 255, 0.62), rgba(83, 232, 255, 0));
  box-shadow: 0 0 10px rgba(83, 232, 255, 0.22);
}

.screen-header__title span {
  position: absolute;
  display: block;
  z-index: 1;
  left: 50%;
  bottom: 15px;
  transform: translateX(-50%);
  color: #f5fbff;
  font-size: 29px;
  font-weight: 700;
  letter-spacing: 0;
  white-space: nowrap;
  text-shadow:
      0 0 18px rgba(79, 227, 255, 0.28),
      0 3px 12px rgba(0, 0, 0, 0.24);
}

.screen-header__title span::before,
.screen-header__title span::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 4px;
  height: 22px;
  border-radius: 999px;
  background: linear-gradient(180deg, #5af0ff, #2f84ff);
  box-shadow: 0 0 12px rgba(83, 232, 255, 0.32);
  transform: translateY(-50%);
}

.screen-header__title span::before {
  left: -22px;
}

.screen-header__title span::after {
  right: -22px;
}

.screen-header__title-decoration {
  position: absolute;
  z-index: 1;
  left: 50%;
  bottom: -16px;
  width: 260px;
  height: 10px;
  transform: translateX(-50%);
  filter: drop-shadow(0 0 8px rgba(79, 227, 255, 0.22));
}

.screen-dashboard {
  width: min(100%, 1880px);
  height: calc(100% - 104px);
  flex: 0 0 calc(100% - 104px);
  margin: 0 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-template-rows: minmax(0, 1.72fr) minmax(0, 0.88fr);
  grid-template-areas:
    'overview overview overview monitor monitor monitor monitor monitor monitor right right right'
    'abnormal abnormal abnormal progress progress progress risk risk risk closure closure closure';
  gap: 16px;
  align-items: stretch;
}

.screen-panel,
.screen-panel-group {
  min-width: 0;
  min-height: 0;
}

.screen-panel--overview {
  grid-area: overview;
}

.screen-panel--monitor {
  grid-area: monitor;
}

.screen-panel-group--right {
  grid-area: right;
  display: grid;
  gap: 14px;
  grid-template-rows: minmax(0, 0.86fr) minmax(0, 1.14fr);
}

.screen-panel--abnormal {
  grid-area: abnormal;
}

.screen-panel--progress {
  grid-area: progress;
}

.screen-panel--risk {
  grid-area: risk;
}

.screen-panel--closure {
  grid-area: closure;
}

.screen-panel :deep(.dv-border-box-12),
.screen-panel :deep(.dv-border-box-13),
.screen-panel :deep(.border-box-content) {
  width: 100%;
  height: 100%;
}

.panel-shell {
  position: relative;
  height: 100%;
  padding: 14px 16px 16px;
  overflow: hidden;
  background:
      linear-gradient(180deg, rgba(27, 84, 153, 0.08), transparent 14%),
      linear-gradient(180deg, rgba(6, 20, 38, 0.46), rgba(5, 16, 30, 0.72));
}

.panel-shell::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
      radial-gradient(circle at top right, rgba(94, 200, 255, 0.08), transparent 30%),
      linear-gradient(90deg, transparent, rgba(105, 220, 255, 0.04) 50%, transparent);
  pointer-events: none;
}

.panel-shell::after {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(101, 186, 255, 0.08);
  pointer-events: none;
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
}

.panel-shell > * {
  position: relative;
  z-index: 1;
}

.panel-shell--monitor {
  display: flex;
  flex-direction: column;
  padding: 12px 12px 12px;
}

.panel-shell--monitor .panel-title {
  margin-bottom: 10px;
}

.panel-title,
.panel-title__main {
  display: flex;
  align-items: center;
  gap: 10px;
}

.panel-title {
  margin-bottom: 16px;
}

.panel-title--between {
  justify-content: space-between;
}

.panel-title strong {
  color: var(--text-main);
  font-size: 18px;
  font-weight: 700;
}

.panel-title__bar {
  width: 4px;
  height: 18px;
  border-radius: 999px;
  background: linear-gradient(180deg, #5af0ff, #2f84ff);
  box-shadow: 0 0 12px rgba(83, 232, 255, 0.32);
}

.panel-shell--overview {
  display: grid;
  grid-template-rows: auto 82px minmax(0, 1fr) 108px 66px;
  gap: 10px;
  min-height: 0;
}

.panel-shell--overview .panel-title {
  margin-bottom: 0;
}

.panel-shell--overview .panel-title strong {
  font-size: 20px;
}

.overview-meta {
  display: grid;
  gap: 8px;
  align-content: center;
  padding: 14px 16px;
  background:
      linear-gradient(180deg, rgba(14, 39, 71, 0.86), rgba(8, 24, 43, 0.94)),
      rgba(8, 24, 43, 0.92);
  border: 1px solid rgba(86, 171, 255, 0.16);
  border-radius: 10px;
  box-shadow:
      inset 0 0 0 1px rgba(123, 214, 255, 0.03),
      inset 0 12px 18px rgba(68, 146, 255, 0.05);
}

.overview-meta p {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #ebf7ff;
  font-size: 15px;
  font-weight: 600;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.26);
}

.overview-meta p span {
  color: rgba(230, 242, 255, 0.9);
}

.overview-meta p strong {
  color: #7de9ff;
  font-size: 19px;
  font-weight: 800;
}

.overview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(3, minmax(0, 1fr));
  gap: 10px;
  min-height: 0;
}

.overview-card,
.overview-anomaly,
.overview-status {
  border-radius: 10px;
  background:
      linear-gradient(180deg, rgba(13, 38, 69, 0.9), rgba(8, 24, 43, 0.96)),
      rgba(7, 22, 41, 0.94);
  border: 1px solid rgba(89, 176, 255, 0.14);
  box-shadow:
      inset 0 0 0 1px rgba(130, 221, 255, 0.03),
      inset 0 10px 18px rgba(68, 146, 255, 0.05);
}

.overview-card {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 0;
  padding: 9px 13px;
  overflow: hidden;
}

.overview-card__icon,
.overview-anomaly__icon {
  width: 40px;
  height: 40px;
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background:
      radial-gradient(circle at 30% 30%, rgba(99, 226, 255, 0.28), rgba(18, 56, 91, 0.92)),
      rgba(10, 31, 54, 0.96);
  box-shadow:
      inset 0 0 0 1px rgba(135, 221, 255, 0.08),
      0 0 12px rgba(55, 161, 255, 0.12);
}

.overview-card__icon img,
.overview-anomaly__icon img,
.overview-status__item img {
  display: block;
  object-fit: contain;
}

.overview-card__icon img,
.overview-anomaly__icon img {
  width: 23px;
  height: 23px;
  filter: brightness(0) saturate(100%) invert(77%) sepia(29%) saturate(1576%) hue-rotate(162deg) brightness(101%) contrast(103%);
}

.overview-card__content {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.overview-card__content span {
  color: rgba(223, 240, 255, 0.88);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}

.overview-card__content strong {
  color: var(--cyan);
  font-size: 22px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.02em;
}

.overview-anomaly {
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 0;
  padding: 10px 14px;
  overflow: hidden;
}

.overview-anomaly__grid {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 18px;
}

.overview-anomaly__item {
  display: grid;
  align-content: center;
  gap: 4px;
  min-height: 0;
}

.overview-anomaly__item--full {
  grid-column: 1 / -1;
}

.overview-anomaly__item span {
  color: rgba(223, 240, 255, 0.86);
  font-size: 13px;
  font-weight: 600;
}

.overview-anomaly__item strong {
  color: #68eaff;
  font-size: 22px;
  font-weight: 800;
  line-height: 1;
}

.overview-status {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: center;
  gap: 8px 14px;
  margin-top: 0;
  min-height: 0;
  padding: 10px 14px;
  overflow: hidden;
}

.overview-status__item {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  color: rgba(215, 235, 255, 0.86);
  font-size: 13px;
  font-weight: 600;
}

.overview-status__item img {
  width: 16px;
  height: 16px;
  filter: brightness(0) saturate(100%) invert(74%) sepia(42%) saturate(511%) hue-rotate(72deg) brightness(105%) contrast(95%);
}

.overview-status__item strong {
  color: #74ef8f;
  font-size: 13px;
  font-weight: 700;
}

.monitor-stage {
  position: relative;
  flex: 1 1 auto;
  height: auto;
  min-height: clamp(360px, 34vh, 520px);
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid rgba(96, 198, 255, 0.18);
  background: rgba(5, 19, 33, 0.82);
  box-shadow:
      inset 0 0 0 1px rgba(149, 223, 255, 0.04),
      0 12px 30px rgba(0, 0, 0, 0.18);
}

.monitor-stage::before {
  content: '';
  position: absolute;
  inset: 10px;
  border: 1px solid rgba(115, 202, 255, 0.12);
  pointer-events: none;
  z-index: 2;
}

.monitor-stage::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
      linear-gradient(to bottom, rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.2)),
      linear-gradient(transparent 96%, rgba(111, 224, 255, 0.06) 100%);
  pointer-events: none;
  z-index: 1;
}

.monitor-stage img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}

.monitor-stage__corner {
  position: absolute;
  width: 28px;
  height: 28px;
  z-index: 3;
  border-color: rgba(108, 224, 255, 0.65);
  border-style: solid;
  filter: drop-shadow(0 0 8px rgba(83, 232, 255, 0.22));
}

.monitor-stage__corner--tl {
  left: 10px;
  top: 10px;
  border-width: 2px 0 0 2px;
}

.monitor-stage__corner--tr {
  right: 10px;
  top: 10px;
  border-width: 2px 2px 0 0;
}

.monitor-stage__corner--bl {
  left: 10px;
  bottom: 10px;
  border-width: 0 0 2px 2px;
}

.monitor-stage__corner--br {
  right: 10px;
  bottom: 10px;
  border-width: 0 2px 2px 0;
}

.monitor-stage__stats,
.monitor-stage__alert,
.monitor-stage__summary,
.monitor-marker,
.monitor-marker__label {
  position: absolute;
  z-index: 3;
}

.monitor-stage__stats {
  left: 20px;
  top: 20px;
  padding: 9px 11px;
  border-radius: 10px;
  background: rgba(5, 18, 35, 0.82);
  border: 1px solid rgba(106, 193, 255, 0.2);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.16);
}

.monitor-stage__stats p {
  margin: 0 0 6px;
  color: #eef8ff;
  font-size: 11px;
}

.monitor-stage__stats p:last-child {
  margin-bottom: 0;
}

.monitor-stage__alert {
  right: 20px;
  top: 20px;
  display: grid;
  gap: 4px;
  max-width: 212px;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(20, 36, 68, 0.88);
  border: 1px solid rgba(100, 181, 255, 0.22);
}

.monitor-stage__alert span,
.monitor-stage__alert small {
  color: var(--text-soft);
  font-size: 11px;
}

.monitor-stage__alert strong {
  color: #ff9caf;
  font-size: 13px;
}

.monitor-marker {
  border: 2px solid;
  background: rgba(255, 255, 255, 0.04);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.06);
}

.monitor-marker--danger {
  border-color: rgba(255, 92, 124, 0.9);
  background: rgba(255, 92, 124, 0.12);
}

.monitor-marker--warning {
  border-color: rgba(255, 171, 63, 0.9);
  background: rgba(255, 171, 63, 0.14);
}

.monitor-marker__label {
  left: -2px;
  top: -28px;
  padding: 3px 7px;
  border-radius: 6px;
  color: #f6fbff;
  font-size: 11px;
  white-space: nowrap;
}

.monitor-marker--danger .monitor-marker__label {
  background: rgba(218, 71, 99, 0.9);
}

.monitor-marker--warning .monitor-marker__label {
  background: rgba(213, 122, 19, 0.92);
}

.monitor-stage__summary {
  left: 50%;
  bottom: 16px;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: min(84%, 560px);
  padding: 7px 12px;
  border-radius: 10px;
  background: rgba(10, 33, 60, 0.92);
  border: 1px solid rgba(103, 196, 255, 0.18);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.2);
}

.monitor-stage__summary span {
  color: #eef8ff;
  font-size: 11px;
}

.monitor-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.monitor-actions__button {
  min-width: 78px;
  height: 28px;
  padding: 0 10px;
  border: 1px solid rgba(88, 193, 255, 0.24);
  border-radius: 8px;
  background: linear-gradient(180deg, rgba(15, 58, 96, 0.84), rgba(6, 28, 52, 0.94));
  color: #d9f2ff;
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.monitor-actions__button:hover {
  transform: translateY(-1px);
  border-color: rgba(115, 219, 255, 0.42);
  box-shadow: 0 10px 18px rgba(4, 16, 33, 0.22);
}

.panel-shell--status {
  display: flex;
  flex-direction: column;
  padding: 12px;
  min-height: 0;
}

.panel-shell--status .panel-title {
  flex: 0 0 auto;
  margin-bottom: 8px;
}

.panel-shell--status .panel-title strong {
  font-size: 20px;
}

.panel-part{
  position: relative;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) 23px;
  flex: 1 1 auto;
  min-height: 0;
  padding: 10px 14px 11px;
  background:
      linear-gradient(180deg, rgba(16, 47, 84, 0.9), rgba(7, 24, 44, 0.96)),
      linear-gradient(90deg, rgba(76, 199, 255, 0.08), transparent 42%, rgba(106, 238, 170, 0.05)),
      rgba(8, 24, 43, 0.92);
  border: 1px solid rgba(92, 190, 255, 0.2);
  border-radius: 8px;
  box-shadow:
      inset 0 0 0 1px rgba(151, 225, 255, 0.04),
      inset 0 14px 22px rgba(68, 146, 255, 0.06),
      0 10px 18px rgba(2, 10, 24, 0.12);
  overflow: hidden;
}

.panel-part::before {
  content: '';
  position: absolute;
  left: 18px;
  right: 18px;
  top: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(97, 229, 255, 0.78), transparent);
  box-shadow: 0 0 12px rgba(83, 232, 255, 0.22);
}

.panel-part::after {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(103, 198, 255, 0.08);
  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
  pointer-events: none;
}

.status-head {
  display: grid;
  gap: 5px;
  padding: 0 2px 7px;
  min-height: 0;
  border-bottom: 1px solid rgba(104, 182, 255, 0.12);
}

.status-head__row,
.status-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.status-head__item,
.status-head__task,
.status-footer {
  color: rgba(228, 242, 255, 0.94);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.2px;
  line-height: 1.25;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
}

.status-head__item {
  display: inline-flex;
  align-items: center;
  min-height: 22px;
  padding: 0 9px;
  border: 1px solid rgba(94, 185, 255, 0.14);
  border-radius: 6px;
  background:
      linear-gradient(180deg, rgba(19, 57, 96, 0.52), rgba(7, 27, 50, 0.38)),
      rgba(6, 25, 45, 0.38);
}

.status-head__item strong,
.status-footer strong {
  color: #f7fbff;
  font-weight: 700;
}

.status-head__online {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #73f4a3 !important;
  text-shadow: 0 0 10px rgba(94, 236, 157, 0.34);
}

.status-head__online::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #75f4a4;
  box-shadow: 0 0 8px rgba(117, 244, 164, 0.62);
}

.status-head__task strong {
  color: #73d7ff;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(71, 200, 255, 0.24);
}

.status-head__task {
  display: flex;
  align-items: center;
  min-height: 22px;
  padding: 0 9px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  border-left: 2px solid rgba(83, 232, 255, 0.78);
  border-radius: 6px;
  background: linear-gradient(90deg, rgba(71, 183, 255, 0.14), rgba(7, 27, 50, 0.02));
}

.status-main {
  display: grid;
  grid-template-columns: 82px 24px minmax(126px, 1fr);
  column-gap: 12px;
  align-items: center;
  min-height: 0;
  margin: 5px 0;
}

.status-circle {
  justify-self: center;
}

.status-circle__outer {
  position: relative;
  width: 82px;
  height: 82px;
  padding: 5px;
  border-radius: 50%;
  box-shadow:
      0 0 18px rgba(83, 232, 255, 0.2),
      inset 0 0 16px rgba(65, 148, 255, 0.1);
}

.status-circle__outer::after {
  content: '';
  position: absolute;
  inset: 6px;
  border-radius: 50%;
  border: 1px solid rgba(96, 192, 255, 0.16);
  pointer-events: none;
}

.status-circle__inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  text-align: center;
  background:
      linear-gradient(180deg, rgba(19, 57, 100, 0.42), rgba(5, 18, 34, 0.96) 76%),
      rgba(7, 22, 40, 0.96);
  border: 1px solid rgba(94, 184, 255, 0.12);
  box-shadow: inset 0 0 14px rgba(83, 232, 255, 0.08);
}

.status-circle__inner span {
  color: rgba(229, 241, 255, 0.88);
  font-size: 12px;
  font-weight: 600;
}

.status-circle__inner strong {
  color: #58e6ff;
  font-size: 17px;
  line-height: 1;
  text-shadow: 0 0 14px rgba(68, 224, 255, 0.24);
}

.status-battery {
  display: grid;
  justify-items: center;
  gap: 4px;
  align-self: center;
}

.status-battery__tip {
  color: rgba(150, 197, 238, 0.9);
  font-size: 10px;
  letter-spacing: 1px;
}

.status-battery__shell {
  position: relative;
  width: 18px;
  height: 70px;
  padding: 3px;
  border-radius: 6px;
  background:
      linear-gradient(180deg, rgba(15, 42, 74, 0.96), rgba(9, 25, 46, 0.98)),
      rgba(10, 28, 49, 0.96);
  border: 1px solid rgba(86, 171, 255, 0.26);
  box-shadow:
      inset 0 0 10px rgba(104, 192, 255, 0.08),
      0 0 14px rgba(50, 138, 255, 0.12);
  overflow: hidden;
}

.status-battery__shell::before {
  content: '';
  position: absolute;
  left: 50%;
  top: -5px;
  width: 10px;
  height: 4px;
  border-radius: 2px;
  background: rgba(135, 207, 255, 0.72);
  transform: translateX(-50%);
}

.status-battery__fill {
  position: absolute;
  left: 3px;
  right: 3px;
  bottom: 3px;
  border-radius: 4px;
  background: linear-gradient(180deg, #78f8a8 0%, #41ebff 48%, #2f72ff 100%);
  box-shadow:
      inset 0 0 10px rgba(255, 255, 255, 0.18),
      0 0 12px rgba(83, 232, 255, 0.24);
}

.status-telemetry {
  display: grid;
  gap: 0;
  align-content: center;
  justify-content: stretch;
  align-self: center;
  min-width: 0;
  padding: 4px 8px;
  border: 1px solid rgba(93, 183, 255, 0.14);
  border-radius: 8px;
  background:
      linear-gradient(180deg, rgba(13, 43, 76, 0.64), rgba(5, 22, 41, 0.56)),
      rgba(6, 24, 44, 0.48);
  box-shadow:
      inset 0 0 0 1px rgba(154, 226, 255, 0.03),
      inset 0 8px 16px rgba(67, 144, 255, 0.04);
}

.status-telemetry__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 20px;
  color: rgba(233, 243, 255, 0.92);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.status-telemetry__row + .status-telemetry__row {
  border-top: 1px solid rgba(109, 189, 255, 0.1);
}

.status-telemetry__row span {
  color: rgba(225, 238, 255, 0.92);
}

.status-telemetry__row strong {
  color: #f5fbff;
  font-size: 13px;
  font-weight: 700;
}

.status-telemetry__row--signal {
  align-items: center;
}

.status-telemetry__row--signal strong {
  color: #79ee9f;
}

.status-telemetry__signal {
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.status-signal {
  display: flex;
  align-items: flex-end;
  gap: 4px;
  height: 18px;
}

.status-signal i {
  display: block;
  width: 5px;
  border-radius: 3px 3px 1px 1px;
  background: rgba(125, 169, 214, 0.34);
}

.status-signal i:nth-child(1) { height: 6px; }
.status-signal i:nth-child(2) { height: 9px; }
.status-signal i:nth-child(3) { height: 12px; }
.status-signal i:nth-child(4) { height: 15px; }
.status-signal i:nth-child(5) { height: 18px; }

.status-signal i.is-active {
  background: linear-gradient(180deg, #8ff6a8, #3ed7ff);
  box-shadow: 0 0 8px rgba(83, 232, 255, 0.24);
}

.status-footer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  margin-top: 0;
  padding-top: 5px;
  border-top: 1px solid rgba(104, 182, 255, 0.12);
}

.status-footer span {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
  min-height: 21px;
  padding: 0 7px;
  border: 1px solid rgba(93, 183, 255, 0.12);
  border-radius: 6px;
  background:
      linear-gradient(180deg, rgba(18, 55, 94, 0.48), rgba(7, 27, 49, 0.34)),
      rgba(6, 24, 44, 0.36);
  white-space: nowrap;
}

.status-footer strong {
  margin-left: 5px;
  font-size: 12px;
}

.panel-shell--warning {
  display: flex;
  flex-direction: column;
}

.panel-shell--warning .panel-title {
  margin-bottom: 10px;
}

.warning-panel__more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  color: #86cfff;
  filter: drop-shadow(0 0 8px rgba(109, 201, 255, 0.18));
}

.warning-panel__more svg {
  width: 18px;
  height: 18px;
}

.warning-list {
  display: grid;
  gap: 8px;
  flex: 1;
}

.warning-item {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 94px;
  align-items: center;
  gap: 14px;
  padding: 9px 10px 10px;
  border-radius: 12px;
  border: 1px solid rgba(86, 171, 255, 0.18);
  background:
      linear-gradient(180deg, rgba(18, 42, 75, 0.92), rgba(8, 28, 52, 0.96)),
      rgba(8, 28, 52, 0.96);
  box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.03),
      0 10px 18px rgba(2, 11, 24, 0.18);
  overflow: hidden;
}

.warning-item::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.04), transparent 34%);
  pointer-events: none;
}

.warning-item--danger {
  border-color: rgba(255, 104, 134, 0.28);
  background:
      linear-gradient(180deg, rgba(98, 35, 57, 0.92), rgba(61, 23, 38, 0.96)),
      rgba(61, 23, 38, 0.96);
}

.warning-item--warning {
  border-color: rgba(236, 171, 79, 0.24);
  background:
      linear-gradient(180deg, rgba(107, 71, 29, 0.92), rgba(67, 45, 19, 0.96)),
      rgba(67, 45, 19, 0.96);
}

.warning-item--info {
  border-color: rgba(92, 165, 255, 0.2);
}

.warning-item__content,
.warning-item__headline,
.warning-item__thumb {
  position: relative;
  z-index: 1;
}

.warning-item__content {
  display: grid;
  gap: 12px;
  min-width: 0;
}

.warning-item__headline {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
}

.warning-item__time {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  color: #eff7ff;
  font-size: 12px;
  font-weight: 700;
}

.warning-item__time i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #68c9ff;
  box-shadow: 0 0 8px currentColor;
}

.warning-item__title {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: flex-start;
  flex-wrap: wrap;
  flex: 1;
}

.warning-item__title em,
.warning-item__title strong {
  font-style: normal;
  line-height: 1.2;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.32);
}

.warning-item__tag {
  color: #9fdcff;
  font-size: 12px;
  font-weight: 700;
}

.warning-item__title strong {
  color: #f8fbff;
  font-size: 14px;
  font-weight: 700;
}

.warning-item__drone {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  color: #b8d8ff;
  font-size: 12px;
  font-weight: 600;
}

.warning-item__drone strong {
  font-size: 12px;
  font-weight: 700;
}

.warning-item__thumb {
  display: flex;
  justify-content: flex-end;
}

.warning-item--danger .warning-item__time i {
  background: #ff5e78;
}

.warning-item--danger .warning-item__tag,
.warning-item--danger .warning-item__drone strong {
  color: #ff8d66;
}

.warning-item--warning .warning-item__time i {
  background: #ffc247;
}

.warning-item--warning .warning-item__tag,
.warning-item--warning .warning-item__drone strong {
  color: #ffc85e;
}

.warning-item--info .warning-item__time i {
  background: #f4c64f;
}

.warning-item--info .warning-item__tag,
.warning-item--info .warning-item__drone strong {
  color: #ffd86e;
}

.warning-item img {
  width: 84px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid rgba(185, 228, 255, 0.2);
  box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.05),
      0 4px 12px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.chart-shell__canvas {
  width: 100%;
}

.chart-shell__canvas--donut {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(40%, 190px);
  height: auto;
  aspect-ratio: 1 / 1;
  transform: translate(-50%, -50%);
}

.chart-shell__canvas--bar {
  height: 216px;
}

.panel-shell--abnormal {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.panel-shell--abnormal .panel-title {
  margin-bottom: 10px;
}

.abnormal-orbit {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.abnormal-orbit::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(54%, 206px);
  height: auto;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(83, 174, 255, 0.12), rgba(12, 27, 50, 0) 68%);
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.abnormal-orbit__center {
  position: absolute;
  left: 50%;
  top: 50%;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 84px;
  height: 84px;
  text-align: center;
  transform: translate(-50%, -50%);
  pointer-events: none;
  border-radius: 50%;
  background:
      radial-gradient(circle at 50% 35%, rgba(21, 58, 105, 0.4), rgba(8, 22, 40, 0.96) 72%),
      rgba(8, 22, 40, 0.96);
  border: 1px solid rgba(96, 176, 255, 0.16);
  box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.03),
      0 0 18px rgba(42, 116, 255, 0.08);
}

.abnormal-orbit__center span,
.abnormal-orbit__center small {
  display: block;
  line-height: 1.1;
}

.abnormal-orbit__center span {
  color: #eaf6ff;
  font-size: 12px;
  font-weight: 700;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.abnormal-orbit__center span strong {
  color: #f8fbff;
  font-size: 14px;
}

.abnormal-orbit__center small {
  color: rgba(216, 233, 248, 0.82);
  font-size: 12px;
  font-weight: 600;
}

.abnormal-orbit__center small em {
  color: #ff8ba0;
  font-style: normal;
}

.abnormal-callout {
  position: absolute;
  z-index: 2;
  display: grid;
  gap: 6px;
  width: 104px;
}

.abnormal-callout::before {
  content: '';
  position: absolute;
  top: 15px;
  width: 34px;
  height: 2px;
  background: rgba(96, 138, 198, 0.56);
  border-radius: 999px;
  box-shadow: 0 0 8px rgba(83, 232, 255, 0.08);
  pointer-events: none;
}

.abnormal-callout::after {
  content: '';
  position: absolute;
  top: 15px;
  width: 20px;
  height: 2px;
  background: rgba(96, 138, 198, 0.56);
  border-radius: 999px;
  box-shadow: 0 0 8px rgba(83, 232, 255, 0.08);
  pointer-events: none;
}

.abnormal-callout__name {
  color: #f2f9ff;
  font-size: 14px;
  font-weight: 700;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.32);
}

.abnormal-callout__delta {
  color: rgba(186, 212, 238, 0.74);
  font-size: 12px;
  font-style: normal;
  font-weight: 600;
}

.abnormal-callout__delta em {
  color: rgba(233, 244, 255, 0.82);
  font-style: normal;
}

.abnormal-callout--lt {
  left: 8%;
  top: 17%;
  text-align: left;
}

.abnormal-callout--lt::before {
  left: calc(100% + 4px);
}

.abnormal-callout--lt::after {
  left: calc(100% + 35px);
  transform-origin: left center;
  transform: rotate(45deg);
}

.abnormal-callout--rt {
  right: 8%;
  top: 17%;
  text-align: right;
}

.abnormal-callout--rt::before {
  right: calc(100% + 4px);
}

.abnormal-callout--rt::after {
  right: calc(100% + 35px);
  transform-origin: right center;
  transform: rotate(-45deg);
}

.abnormal-callout--lb {
  left: 8%;
  bottom: 17%;
  text-align: left;
}

.abnormal-callout--lb::before {
  left: calc(100% + 4px);
}

.abnormal-callout--lb::after {
  left: calc(100% + 35px);
  transform-origin: left center;
  transform: rotate(-45deg);
}

.abnormal-callout--rb {
  right: 8%;
  bottom: 17%;
  text-align: right;
}

.abnormal-callout--rb::before {
  right: calc(100% + 4px);
}

.abnormal-callout--rb::after {
  right: calc(100% + 35px);
  transform-origin: right center;
  transform: rotate(45deg);
}

.panel-shell--progress {
  display: flex;
  flex-direction: column;
}

.task-card {
  display: grid;
  flex: 1;
  align-content: space-between;
  gap: 14px;
  padding: 16px 18px 15px;
  border-radius: 12px;
  background:
      linear-gradient(180deg, rgba(14, 40, 73, 0.88), rgba(8, 24, 43, 0.96)),
      rgba(8, 24, 43, 0.96);
  border: 1px solid rgba(87, 176, 255, 0.14);
  box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.03),
      inset 0 12px 18px rgba(65, 137, 255, 0.04);
}

.task-card__headline,
.task-card__meta-line,
.task-card__footer-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.task-card__headline {
  display: grid;
  grid-template-columns: 18px 64px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  color: #eef8ff;
  font-size: 15px;
  font-weight: 700;
}

.task-card__headline strong,
.task-card__info strong {
  color: #f4fbff;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.24);
}

.task-card__tag,
.task-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #72ccff;
}

.task-card__tag {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: rgba(78, 179, 255, 0.12);
  box-shadow: 0 0 10px rgba(86, 190, 255, 0.14);
}

.task-card__icon {
  width: 18px;
  height: 18px;
}

.task-card__icon svg,
.task-card__tag svg,
.task-card__progress-title svg {
  width: 100%;
  height: 100%;
}

.task-card__icon--ghost {
  opacity: 0;
}

.task-card__label {
  color: rgba(220, 236, 251, 0.92);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.task-card__meta-line {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  align-items: center;
  gap: 14px;
}

.task-card__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 206px;
  gap: 14px;
  align-items: center;
}

.task-card__schedule {
  display: grid;
  gap: 12px;
}

.task-card__info {
  display: grid;
  grid-template-columns: 18px 64px minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: rgba(233, 242, 255, 0.92);
}

.task-card__info strong {
  min-width: 0;
}

.task-card__info--status {
  justify-items: start;
}

.task-card__info--status .task-card__icon {
  color: #6bc9ff;
}

.task-card__accent {
  color: #67e5a2 !important;
}

.task-card__value {
  display: block;
  min-width: 0;
  white-space: nowrap;
}

.task-card__value--compact {
  font-size: 12px !important;
  letter-spacing: 0;
}

.task-card__progress {
  padding-top: 2px;
}

.task-card__progress-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.task-card__progress-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(220, 236, 251, 0.92);
  font-size: 14px;
  font-weight: 700;
}

.task-card__progress-title svg {
  width: 16px;
  height: 16px;
  color: #76cbff;
}

.task-card__progress-meta strong {
  color: #f6fbff;
  font-size: 16px;
  font-weight: 700;
}

.task-card__bar {
  position: relative;
  height: 12px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(76, 107, 151, 0.26);
  border: 1px solid rgba(86, 171, 255, 0.12);
  box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.18);
}

.task-card__bar span {
  position: absolute;
  inset: 1px auto 1px 1px;
  border-radius: 999px;
  background: linear-gradient(90deg, #2c7bff 0%, #4fe6ff 100%);
  box-shadow: 0 0 12px rgba(83, 232, 255, 0.22);
}

.task-card__footer-line {
  padding-top: 2px;
}

.task-card__state {
  color: #49cfff !important;
}

.task-card__info--final {
  justify-content: flex-end;
}

.panel-shell--risk {
  display: flex;
  flex-direction: column;
}

.panel-shell--risk .panel-title {
  margin-bottom: 6px;
}

.risk-panel {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.risk-panel__list {
  display: grid;
  grid-template-rows: repeat(4, minmax(0, 1fr));
  align-content: stretch;
  gap: 4px;
  padding-top: 20px;
  padding-bottom: 12px;
}

.risk-panel__item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 1px;
  color: #eef8ff;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
}

.risk-panel__order {
  color: #ffd37a;
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
}

.risk-panel__item strong {
  color: #eef8ff;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.25;
}

.risk-panel__chart-shell {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  padding: 2px 0 0;
}

.risk-scale {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  margin: 0 0 2px;
  padding: 0 24px 0 146px;
  color: #ffbc63;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1px;
}

.risk-scale span:nth-child(1) {
  justify-self: start;
}

.risk-scale span:nth-child(2) {
  justify-self: center;
}

.risk-scale span:nth-child(3) {
  justify-self: end;
}

.chart-shell__canvas--bar {
  flex: 1;
  height: auto;
  min-height: 214px;
}

.panel-shell--closure {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

.panel-shell--closure .panel-title {
  flex: 0 0 auto;
  margin-bottom: 0;
}

.closure-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: minmax(76px, 1fr);
  gap: 11px;
  flex: 0 1 30%;
  min-height: 76px;
}

.closure-card {
  min-height: 0;
  padding: 10px;
  border-radius: 10px;
  background:
      linear-gradient(180deg, rgba(14, 41, 73, 0.84), rgba(8, 24, 43, 0.96)),
      rgba(8, 24, 43, 0.94);
  border: 1px solid rgba(86, 171, 255, 0.14);
  box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.03),
      inset 0 10px 16px rgba(71, 146, 255, 0.04);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  text-align: center;
}

.closure-card span {
  display: block;
  color: rgba(225, 239, 251, 0.9);
  font-size: 14px;
  line-height: 1.15;
  font-weight: 700;
  margin-bottom: 0;
}

.closure-card strong {
  color: #53dfff;
  font-size: 27px;
  line-height: 1;
  text-shadow: 0 0 12px rgba(84, 223, 255, 0.18);
}

.closure-card--danger strong {
  color: #ff8f84;
  text-shadow: 0 0 12px rgba(255, 143, 132, 0.14);
}

.closure-detail {
  position: relative;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  min-height: 0;
  margin-top: 0;
  padding: 16px 18px 18px;
  border-radius: 12px;
  background:
      linear-gradient(180deg, rgba(17, 47, 83, 0.82), rgba(8, 24, 43, 0.96)),
      rgba(8, 24, 43, 0.96);
  border: 1px solid rgba(86, 171, 255, 0.14);
  overflow: hidden;
}

.closure-detail::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.04), transparent 45%);
  pointer-events: none;
}

.closure-detail__header,
.closure-detail__record,
.closure-detail__footer {
  position: relative;
  z-index: 1;
}

.closure-detail__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: rgba(227, 239, 252, 0.88);
  font-size: 14px;
  font-weight: 700;
}

.closure-detail__header strong {
  color: #9fc7ff;
  font-size: 15px;
}

.closure-detail__record {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  color: #eef8ff;
  font-size: 19px;
  font-weight: 700;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.28);
}

.closure-detail__record strong {
  color: #eef8ff;
  font-size: 18px;
  font-weight: 700;
  min-width: 0;
  white-space: nowrap;
}

.closure-detail__record em {
  color: #62ea99;
  font-size: 17px;
  font-style: normal;
  font-weight: 700;
  text-shadow: 0 0 10px rgba(98, 234, 153, 0.16);
}

.closure-detail__footer {
  color: rgba(227, 239, 252, 0.9);
  font-size: 16px;
  font-weight: 700;
}

.closure-detail__footer strong {
  color: #5ce2ff;
  font-size: 16px;
}

.closure-detail__sparkle {
  position: absolute;
  right: -4px;
  bottom: -8px;
  width: 74px;
  height: 74px;
  color: rgba(234, 241, 249, 0.82);
  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.08));
  pointer-events: none;
}

.closure-detail__sparkle svg {
  width: 100%;
  height: 100%;
}

</style>
