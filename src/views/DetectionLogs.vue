<template>
  <div class="logs-page">
    <section class="logs-toolbar">
      <div class="logs-toolbar__filters">
        <el-date-picker
          v-model="filterForm.range"
          class="logs-filter logs-filter--range"
          popper-class="logs-date-popper"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
        />

        <el-select
          v-model="filterForm.type"
          class="logs-filter logs-filter--select"
          popper-class="logs-select-popper"
          placeholder="请选择检测类型"
          clearable
        >
          <el-option
            v-for="item in typeOptions"
            :key="item"
            :label="item"
            :value="item"
          />
        </el-select>

        <el-button type="primary" icon="el-icon-search" @click="applyFilters">
          查询
        </el-button>
        <el-button plain icon="el-icon-refresh-left" @click="resetFilters">
          重置
        </el-button>
        <el-button type="success" icon="el-icon-plus" @click="openCreateDialog">
          新增记录
        </el-button>
      </div>
    </section>

    <section class="logs-table-card">
      <div class="logs-table-shell">
        <el-table
          :data="pagedLogs"
          stripe
          row-key="id"
          empty-text="暂无符合条件的检测记录"
        >
          <el-table-column label="序号" width="78" align="center" :index="indexMethod" type="index" />

          <el-table-column prop="type" label="检测类型" min-width="176">
            <template slot-scope="scope">
              <span class="logs-type" :class="typeClass(scope.row.type)">
                {{ scope.row.type }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="time" label="时间" min-width="178" />
          <el-table-column prop="location" label="地点" min-width="188" />

          <el-table-column prop="content" label="内容" min-width="340">
            <template slot-scope="scope">
              <div class="logs-content-cell">
                <strong>{{ scope.row.content }}</strong>
                <span>记录编号 #{{ formatLogId(scope.row.id) }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" width="116" align="center">
            <template slot-scope="scope">
              <el-tag :type="statusTagType(scope.row.status)" size="small" effect="dark">
                {{ scope.row.status }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column label="处理情况" min-width="224">
            <template slot-scope="scope">
              <div class="logs-handle-cell">
                <strong>{{ scope.row.handler || '待处理' }}</strong>
                <span>{{ scope.row.handledAt ? `处理时间：${scope.row.handledAt}` : '尚未填写处理信息' }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="图片" width="132" align="center">
            <template slot-scope="scope">
              <img
                class="logs-thumb"
                :src="scope.row.preview"
                :alt="scope.row.content"
                @click="openPreview(scope.row)"
              >
            </template>
          </el-table-column>

          <el-table-column label="操作" width="246" align="center" fixed="right">
            <template slot-scope="scope">
              <div class="logs-actions">
                <el-button
                  size="mini"
                  type="success"
                  plain
                  @click="openHandleDialog(scope.row)"
                >
                  {{ scope.row.status === '已处理' ? '更新处理' : '处理' }}
                </el-button>
                <el-button size="mini" plain @click="openEditDialog(scope.row)">
                  修改
                </el-button>
                <el-button size="mini" type="danger" plain @click="deleteLog(scope.row)">
                  删除
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="logs-pagination">
        <div class="logs-pagination__summary">
<!--          {{ paginationSummary }}-->
        </div>
        <el-pagination
          background
          :current-page="currentPage"
          :page-size="pageSize"
          :page-sizes="[5, 8, 10]"
          :total="filteredLogs.length"
          layout="total, sizes, prev, pager, next"
          @size-change="handlePageSizeChange"
          @current-change="handleCurrentPageChange"
        />
      </div>
    </section>

    <el-dialog
      title="检测详情"
      :visible.sync="dialogVisible"
      width="760px"
      append-to-body
      custom-class="logs-preview-dialog"
      @closed="handlePreviewDialogClosed"
    >
      <div v-if="activeLog" class="logs-preview">
        <img :src="activeLog.preview" :alt="activeLog.content">
        <div class="logs-preview__meta">
          <h4>{{ activeLog.content }}</h4>
          <p>时间：{{ activeLog.time }}</p>
          <p>地点：{{ activeLog.location }}</p>
          <p>类型：{{ activeLog.type }}</p>
          <p>状态：{{ activeLog.status }}</p>
          <p>处理人：{{ activeLog.handler || '未处理' }}</p>
          <p>处理时间：{{ activeLog.handledAt || '--' }}</p>
          <p>处理说明：{{ activeLog.handleNote || '暂无处理说明' }}</p>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      :title="recordDialogTitle"
      :visible.sync="recordDialogVisible"
      width="760px"
      append-to-body
      custom-class="logs-form-dialog logs-form-dialog--record"
      :close-on-click-modal="false"
      @closed="handleRecordDialogClosed"
    >

      <el-form
        ref="recordForm"
        :model="recordForm"
        :rules="recordRules"
        label-position="top"
        class="logs-form"
      >
        <section class="logs-form-section">
          <div class="logs-form-grid">
            <el-form-item label="检测时间" prop="time">
              <el-date-picker
                v-model="recordForm.time"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="请选择检测时间"
              />
            </el-form-item>

            <el-form-item label="地点" prop="location">
              <el-input
                v-model="recordForm.location"
                placeholder="请输入检测地点"
                maxlength="40"
                clearable
              />
            </el-form-item>
          </div>

          <el-form-item label="检测类型" prop="type">
            <el-input
              v-model="recordForm.type"
              placeholder="请输入检测类型"
              maxlength="30"
              clearable
            />
          </el-form-item>

          <el-form-item label="记录内容" prop="content">
            <el-input
              v-model="recordForm.content"
              type="textarea"
              :rows="4"
              maxlength="160"
              show-word-limit
              placeholder="请输入记录内容"
            />
          </el-form-item>
        </section>

        <section class="logs-form-section logs-form-section--compact">
          <div class="logs-form-section__title">
            <div>
              <p>IMAGE BINDING</p>
              <strong>图片信息</strong>
            </div>
            <span>选择最接近现场情况的抓拍图，便于记录回看。</span>
          </div>

          <div class="logs-form-grid logs-form-grid--align-start">
            <el-form-item label="关联图片" prop="imageUrl">
              <el-select
                v-model="recordForm.imageUrl"
                popper-class="logs-select-popper"
                filterable
                placeholder="请选择关联图片"
              >
                <el-option
                  v-for="item in imageOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>

            <div class="logs-image-card">
              <span>图片预览</span>
              <img :src="selectedRecordPreview" alt="记录图片预览">
            </div>
          </div>
        </section>
      </el-form>

      <span slot="footer" class="logs-dialog-actions">
        <el-button @click="recordDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitRecordForm">
          {{ recordDialogMode === 'create' ? '新增记录' : '保存修改' }}
        </el-button>
      </span>
    </el-dialog>

    <el-dialog
      :title="handleDialogTitle"
      :visible.sync="handleDialogVisible"
      width="680px"
      append-to-body
      custom-class="logs-form-dialog logs-form-dialog--handle"
      :close-on-click-modal="false"
      @closed="handleHandleDialogClosed"
    >
      <div v-if="currentHandleLog" class="logs-handle-panel">
        <div class="logs-handle-panel__intro">
          <h4>{{ currentHandleLog.content }}</h4>
          <p>{{ currentHandleLog.location }} | {{ currentHandleLog.time }}</p>
        </div>

        <el-form
          ref="handleForm"
          :model="handleForm"
          :rules="handleRules"
          label-position="top"
          class="logs-form"
        >
          <div class="logs-form-grid">
            <el-form-item label="处理人" prop="handler">
              <el-input
                v-model="handleForm.handler"
                placeholder="请输入处理人姓名"
                maxlength="20"
                clearable
              />
            </el-form-item>

            <el-form-item label="处理时间" prop="handledAt">
              <el-date-picker
                v-model="handleForm.handledAt"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="请选择处理时间"
              />
            </el-form-item>
          </div>

          <el-form-item label="处理说明" prop="handleNote">
            <el-input
              v-model="handleForm.handleNote"
              type="textarea"
              :rows="4"
              maxlength="160"
              show-word-limit
              placeholder="请输入本条记录的处理措施"
            />
          </el-form-item>
        </el-form>
      </div>

      <span slot="footer" class="logs-dialog-actions">
        <el-button @click="handleDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitHandleForm">
          保存处理结果
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import rawLogs from '@/assets/data/logs.json'

const STORAGE_KEY = 'smart-site-detection-logs'
const detectImages = require.context('../assets/images/detect', false, /\.(png|jpe?g|svg)$/)
const imageMap = detectImages.keys().reduce((map, key) => {
  map[key.replace('./', '')] = detectImages(key)
  return map
}, {})
const defaultImageKey = Object.keys(imageMap)[0] || ''
const fallbackImage = imageMap['gongdi3.jpeg'] || imageMap[defaultImageKey] || ''

const createLogRecord = (item) => {
  const resolvedImageUrl = item.imageUrl || defaultImageKey

  return {
    ...item,
    imageUrl: resolvedImageUrl,
    status: item.status || '待跟进',
    preview: imageMap[resolvedImageUrl] || fallbackImage,
    handler: item.handler || '',
    handledAt: item.handledAt || '',
    handleNote: item.handleNote || ''
  }
}

const stripLogRecord = ({ preview, ...item }) => item

const parseDateTimeValue = (value) => {
  if (!value) {
    return new Date(0)
  }

  return new Date(String(value).replace(/-/g, '/'))
}

const formatDateValue = (value) => {
  if (!value) {
    return null
  }

  return new Date(`${value} 00:00:00`)
}

const padNumber = (value) => String(value).padStart(2, '0')

const getDefaultDateTime = () => {
  const now = new Date()

  return `${now.getFullYear()}-${padNumber(now.getMonth() + 1)}-${padNumber(now.getDate())} ${padNumber(now.getHours())}:${padNumber(now.getMinutes())}:00`
}

const getEmptyRecordForm = () => ({
  id: null,
  time: getDefaultDateTime(),
  location: '',
  type: '',
  content: '',
  imageUrl: defaultImageKey
})

const getEmptyHandleForm = () => ({
  handler: '',
  handledAt: getDefaultDateTime(),
  handleNote: ''
})

const getInitialLogs = () => {
  if (typeof window === 'undefined') {
    return rawLogs.map(createLogRecord)
  }

  try {
    const storedLogs = window.localStorage.getItem(STORAGE_KEY)

    if (storedLogs === null) {
      return rawLogs.map(createLogRecord)
    }

    const parsedLogs = JSON.parse(storedLogs)

    if (!Array.isArray(parsedLogs)) {
      return rawLogs.map(createLogRecord)
    }

    return parsedLogs.map(createLogRecord)
  } catch (error) {
    return rawLogs.map(createLogRecord)
  }
}

export default {
  name: 'DetectionLogsView',
  data () {
    return {
      logs: getInitialLogs(),
      filterForm: {
        range: [],
        type: ''
      },
      activeFilters: {
        range: [],
        type: ''
      },
      currentPage: 1,
      pageSize: 5,
      dialogVisible: false,
      previewLogId: null,
      recordDialogVisible: false,
      recordDialogMode: 'create',
      recordForm: getEmptyRecordForm(),
      handleDialogVisible: false,
      handleTargetId: null,
      handleForm: getEmptyHandleForm(),
      recordRules: {
        time: [
          {
            required: true,
            message: '请选择检测时间',
            trigger: 'change'
          }
        ],
        location: [
          {
            required: true,
            message: '请输入检测地点',
            trigger: 'blur'
          }
        ],
        type: [
          {
            required: true,
            message: '请输入检测类型',
            trigger: 'blur'
          }
        ],
        content: [
          {
            required: true,
            message: '请输入记录内容',
            trigger: 'blur'
          }
        ],
        imageUrl: [
          {
            required: true,
            message: '请选择关联图片',
            trigger: 'change'
          }
        ]
      },
      handleRules: {
        handler: [
          {
            required: true,
            message: '请输入处理人',
            trigger: 'blur'
          }
        ],
        handledAt: [
          {
            required: true,
            message: '请选择处理时间',
            trigger: 'change'
          }
        ],
        handleNote: [
          {
            required: true,
            message: '请输入处理说明',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  computed: {
    activeLog () {
      return this.logs.find((item) => item.id === this.previewLogId) || null
    },
    currentHandleLog () {
      return this.logs.find((item) => item.id === this.handleTargetId) || null
    },
    imageOptions () {
      return Object.keys(imageMap)
        .sort((left, right) => left.localeCompare(right, 'zh-CN'))
        .map((item) => ({
          label: this.formatImageLabel(item),
          value: item
        }))
    },
    typeOptions () {
      return Array.from(new Set(this.logs.map((item) => item.type)))
    },
    selectedRecordPreview () {
      return imageMap[this.recordForm.imageUrl] || fallbackImage
    },
    sortedLogs () {
      return [...this.logs].sort((left, right) => parseDateTimeValue(right.time) - parseDateTimeValue(left.time))
    },
    pendingCount () {
      return this.logs.filter((item) => item.status !== '已处理').length
    },
    filteredLogs () {
      return this.sortedLogs.filter((item) => {
        const matchesType = !this.activeFilters.type || item.type === this.activeFilters.type

        if (!matchesType) {
          return false
        }

        if (!this.activeFilters.range || this.activeFilters.range.length !== 2) {
          return true
        }

        const [start, end] = this.activeFilters.range
        const startDate = formatDateValue(start)
        const endDate = formatDateValue(end)
        const current = parseDateTimeValue(item.time)

        if (!startDate || !endDate) {
          return true
        }

        endDate.setHours(23, 59, 59, 999)

        return current >= startDate && current <= endDate
      })
    },
    totalPages () {
      return Math.max(1, Math.ceil(this.filteredLogs.length / this.pageSize))
    },
    pagedLogs () {
      const start = (this.currentPage - 1) * this.pageSize
      const end = start + this.pageSize
      return this.filteredLogs.slice(start, end)
    },
    paginationSummary () {
      return `当前显示 ${this.pagedLogs.length} 条，共 ${this.filteredLogs.length} 条记录`
    },
    tableDescription () {
      if (!this.filteredLogs.length) {
        return '当前筛选条件下没有检测记录，可直接新增一条记录。'
      }

      const pendingCount = this.filteredLogs.filter((item) => item.status !== '已处理').length

      return `当前匹配 ${this.filteredLogs.length} 条记录，其中待跟进 ${pendingCount} 条。`
    },
    recordDialogTitle () {
      return this.recordDialogMode === 'create' ? '新增检测记录' : '修改检测记录'
    },
    handleDialogTitle () {
      return this.currentHandleLog && this.currentHandleLog.status === '已处理'
        ? '更新处理信息'
        : '处理检测记录'
    }
  },
  watch: {
    logs: {
      deep: true,
      handler () {
        this.persistLogs()
      }
    },
    filteredLogs () {
      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages
      }
    }
  },
  methods: {
    applyFilters () {
      this.activeFilters = {
        range: this.filterForm.range ? [...this.filterForm.range] : [],
        type: this.filterForm.type
      }
      this.currentPage = 1

      this.$message.success(`筛选完成，共匹配 ${this.filteredLogs.length} 条记录`)
    },
    resetFilters () {
      this.filterForm = {
        range: [],
        type: ''
      }
      this.activeFilters = {
        range: [],
        type: ''
      }
      this.currentPage = 1
      this.$message.info('筛选条件已重置')
    },
    openPreview (row) {
      this.previewLogId = row.id
      this.dialogVisible = true
    },
    openCreateDialog () {
      this.recordDialogMode = 'create'
      this.recordForm = getEmptyRecordForm()
      this.recordDialogVisible = true

      this.$nextTick(() => {
        if (this.$refs.recordForm) {
          this.$refs.recordForm.clearValidate()
        }
      })
    },
    openEditDialog (row) {
      this.recordDialogMode = 'edit'
      this.recordForm = {
        id: row.id,
        time: row.time,
        location: row.location,
        type: row.type,
        content: row.content,
        imageUrl: row.imageUrl
      }
      this.recordDialogVisible = true

      this.$nextTick(() => {
        if (this.$refs.recordForm) {
          this.$refs.recordForm.clearValidate()
        }
      })
    },
    openHandleDialog (row) {
      this.handleTargetId = row.id
      this.handleForm = {
        handler: row.handler || '',
        handledAt: row.handledAt || getDefaultDateTime(),
        handleNote: row.handleNote || ''
      }
      this.handleDialogVisible = true

      this.$nextTick(() => {
        if (this.$refs.handleForm) {
          this.$refs.handleForm.clearValidate()
        }
      })
    },
    submitRecordForm () {
      this.$refs.recordForm.validate((valid) => {
        if (!valid) {
          return
        }

        const payload = {
          time: this.recordForm.time,
          location: this.recordForm.location.trim(),
          type: this.recordForm.type.trim(),
          content: this.recordForm.content.trim(),
          imageUrl: this.recordForm.imageUrl
        }

        if (this.recordDialogMode === 'create') {
          const newRecord = createLogRecord({
            id: this.getNextLogId(),
            ...payload,
            status: '待跟进'
          })

          this.logs = [newRecord, ...this.logs]
          this.currentPage = 1
          this.$message.success('检测记录已新增')
        } else {
          const sourceRecord = this.logs.find((item) => item.id === this.recordForm.id)

          if (!sourceRecord) {
            this.$message.error('未找到需要修改的检测记录')
            return
          }

          const updatedRecord = createLogRecord({
            ...sourceRecord,
            ...payload
          })

          this.logs = this.logs.map((item) => (item.id === updatedRecord.id ? updatedRecord : item))
          this.$message.success('检测记录已更新')
        }

        this.recordDialogVisible = false
      })
    },
    submitHandleForm () {
      this.$refs.handleForm.validate((valid) => {
        if (!valid || !this.currentHandleLog) {
          return
        }

        const updatedRecord = createLogRecord({
          ...this.currentHandleLog,
          status: '已处理',
          handler: this.handleForm.handler.trim(),
          handledAt: this.handleForm.handledAt,
          handleNote: this.handleForm.handleNote.trim()
        })

        this.logs = this.logs.map((item) => (item.id === updatedRecord.id ? updatedRecord : item))
        this.handleDialogVisible = false
        this.$message.success('处理结果已保存')
      })
    },
    deleteLog (row) {
      this.$confirm(
        `删除后将无法恢复，确认删除记录 #${this.formatLogId(row.id)} 吗？`,
        '删除确认',
        {
          confirmButtonText: '确认删除',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        this.logs = this.logs.filter((item) => item.id !== row.id)

        if (this.previewLogId === row.id) {
          this.dialogVisible = false
          this.previewLogId = null
        }

        if (this.handleTargetId === row.id) {
          this.handleDialogVisible = false
          this.handleTargetId = null
        }

        this.$message.success('检测记录已删除')
      }).catch(() => {})
    },
    persistLogs () {
      if (typeof window === 'undefined') {
        return
      }

      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(this.logs.map((item) => stripLogRecord(item)))
      )
    },
    handleRecordDialogClosed () {
      this.recordDialogMode = 'create'
      this.recordForm = getEmptyRecordForm()
    },
    handleHandleDialogClosed () {
      this.handleTargetId = null
      this.handleForm = getEmptyHandleForm()
    },
    handlePreviewDialogClosed () {
      this.previewLogId = null
    },
    handleCurrentPageChange (page) {
      this.currentPage = page
    },
    handlePageSizeChange (size) {
      this.pageSize = size
      this.currentPage = 1
    },
    indexMethod (index) {
      return (this.currentPage - 1) * this.pageSize + index + 1
    },
    getNextLogId () {
      return this.logs.reduce((maxId, item) => Math.max(maxId, Number(item.id) || 0), 0) + 1
    },
    formatLogId (id) {
      return String(id).padStart(3, '0')
    },
    formatImageLabel (name) {
      return name.replace(/\.[^.]+$/, '')
    },
    statusTagType (status) {
      return status === '已处理' ? 'success' : 'warning'
    },
    typeClass (type) {
      const typeMap = {
        '机械作业危险靠近': 'logs-type--alert',
        '高处作业防护缺失': 'logs-type--danger',
        '反光衣缺失': 'logs-type--notice',
        '口罩佩戴缺失': 'logs-type--default',
        '基坑临边危险作业': 'logs-type--warning',
        '机械车辆混行': 'logs-type--alert',
        '基坑积水': 'logs-type--warning',
        '临边护栏完好': 'logs-type--success'
      }

      return typeMap[type] || 'logs-type--default'
    }
  }
}
</script>

<style scoped>
.logs-page {
  display: flex;
  flex-direction: column;
  gap: 18px;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.logs-toolbar,
.logs-table-card {
  border-radius: 10px;
  background: linear-gradient(180deg, rgba(8, 33, 52, 0.84), rgba(5, 21, 35, 0.92));
  border: 1px solid rgba(95, 187, 255, 0.14);
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.16);
}

.logs-toolbar {
  flex: 0 0 auto;
  padding: 24px;
  display: grid;
  grid-template-columns: minmax(260px, 1fr) auto;
  gap: 18px 22px;
  align-items: center;
}

.logs-toolbar__header p,
.logs-toolbar__header h3,
.logs-toolbar__header span {
  margin: 0;
}

.logs-toolbar__header p {
  color: #7caad4;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.logs-toolbar__header h3 {
  margin-top: 8px;
  color: #f4fbff;
  font-size: 26px;
}

.logs-toolbar__header span {
  display: inline-block;
  margin-top: 10px;
  color: #8fb5d6;
  line-height: 1.7;
}

.logs-toolbar__stats {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 12px;
}

.logs-stat-pill {
  min-width: 132px;
  padding: 16px 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(9, 39, 62, 0.92), rgba(7, 28, 46, 0.88));
  border: 1px solid rgba(95, 187, 255, 0.16);
}

.logs-stat-pill span,
.logs-stat-pill strong {
  display: block;
}

.logs-stat-pill span {
  color: #8fb4d5;
  font-size: 12px;
}

.logs-stat-pill strong {
  margin-top: 8px;
  color: #ffffff;
  font-size: 26px;
  line-height: 1;
}

.logs-toolbar__filters {
  grid-column: 1 / -1;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.logs-filter--range {
  width: 392px;
}

.logs-filter--select {
  width: 220px;
}

.logs-toolbar__filters ::v-deep .el-input__inner,
.logs-toolbar__filters ::v-deep .el-date-editor.el-input__inner,
.logs-toolbar__filters ::v-deep .el-date-editor .el-range-input {
  color: #edf7ff;
  background: rgba(8, 31, 50, 0.94);
}

.logs-toolbar__filters ::v-deep .el-input__inner,
.logs-toolbar__filters ::v-deep .el-date-editor.el-input__inner {
  height: 44px;
  border-radius: 15px;
  border: 1px solid rgba(95, 187, 255, 0.2);
  box-shadow: inset 0 0 0 1px rgba(6, 20, 32, 0.32);
}

.logs-toolbar__filters ::v-deep .el-date-editor.el-input__inner {
  display: flex;
  align-items: center;
  padding: 0 14px;
}

.logs-toolbar__filters ::v-deep .el-date-editor .el-range-input {
  width: calc((100% - 104px) / 2);
  height: 40px;
  font-size: 14px;
  background: transparent;
}

.logs-toolbar__filters ::v-deep .el-date-editor .el-range-separator {
  width: 40px;
  min-width: 40px;
  padding: 0 4px;
  color: #b8d7f3;
  line-height: 42px;
  text-align: center;
}

.logs-toolbar__filters ::v-deep .el-date-editor .el-range__icon,
.logs-toolbar__filters ::v-deep .el-date-editor .el-range__close-icon,
.logs-toolbar__filters ::v-deep .el-select .el-input__icon {
  color: #8fb5d6;
  line-height: 42px;
}

.logs-toolbar__filters ::v-deep .el-input__inner::placeholder,
.logs-toolbar__filters ::v-deep .el-date-editor .el-range-input::placeholder {
  color: #7f9dbc;
}

.logs-toolbar__filters ::v-deep .el-input.is-focus .el-input__inner,
.logs-toolbar__filters ::v-deep .el-date-editor.is-active,
.logs-toolbar__filters ::v-deep .el-date-editor.is-active:hover,
.logs-toolbar__filters ::v-deep .el-select .el-input.is-focus .el-input__inner,
.logs-toolbar__filters ::v-deep .el-input__inner:focus,
.logs-toolbar__filters ::v-deep .el-date-editor:hover,
.logs-toolbar__filters ::v-deep .el-input__inner:hover {
  border-color: rgba(95, 187, 255, 0.5);
  box-shadow: 0 0 0 3px rgba(0, 215, 255, 0.08);
}

.logs-table-card {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  padding: 18px 18px 16px;
  min-height: 0;
}

.logs-table-card__header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding: 4px 6px 16px;
}

.logs-table-card__header p,
.logs-table-card__header h4,
.logs-table-card__header span {
  margin: 0;
}

.logs-table-card__header p {
  color: #7caad4;
  font-size: 12px;
}

.logs-table-card__header h4 {
  margin-top: 6px;
  color: #f4fbff;
  font-size: 22px;
}

.logs-table-card__header span {
  color: #96bcda;
  font-size: 13px;
}

.logs-table-shell {
  flex: 1;
  min-height: 0;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid rgba(95, 187, 255, 0.12);
}

.logs-table-shell ::v-deep .el-table {
  height: 100%;
  background: transparent;
  color: #edf7ff;
}

.logs-table-shell ::v-deep .el-table th,
.logs-table-shell ::v-deep .el-table tr {
  background: transparent;
}

.logs-table-shell ::v-deep .el-table th.el-table__cell {
  height: 54px;
  background: rgba(8, 29, 46, 0.96);
  color: #cbe6ff;
  border-bottom: 1px solid rgba(138, 196, 240, 0.28);
  font-size: 13px;
}

.logs-table-shell ::v-deep .el-table td.el-table__cell {
  color: #edf7ff;
  border-bottom-color: rgba(109, 171, 219, 0.12);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.logs-table-shell ::v-deep .el-table__body tr > td.el-table__cell {
  background: rgba(8, 31, 50, 0.92) !important;
}

.logs-table-shell ::v-deep .el-table--striped .el-table__body tr.el-table__row--striped td.el-table__cell {
  background: rgba(12, 39, 60, 0.98) !important;
}

.logs-table-shell ::v-deep .el-table__body tr:hover > td.el-table__cell,
.logs-table-shell ::v-deep .el-table__body tr.hover-row > td.el-table__cell {
  background: rgba(18, 57, 86, 0.98) !important;
  color: #ffffff !important;
}

.logs-table-shell ::v-deep .el-table__body tr.current-row > td.el-table__cell {
  background: rgba(16, 49, 74, 0.98) !important;
}

.logs-table-shell ::v-deep .el-table::before {
  display: none;
}

.logs-table-shell ::v-deep .el-table .cell {
  line-height: 1.6;
}

.logs-type {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 92px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.02em;
  border: 1px solid transparent;
}

.logs-type--danger {
  color: #ffd4da;
  background: rgba(115, 21, 39, 0.42);
  border-color: rgba(255, 114, 136, 0.28);
}

.logs-type--warning {
  color: #ffe1b5;
  background: rgba(108, 61, 7, 0.38);
  border-color: rgba(255, 191, 94, 0.26);
}

.logs-type--notice {
  color: #d2e8ff;
  background: rgba(32, 73, 108, 0.42);
  border-color: rgba(122, 194, 255, 0.24);
}

.logs-type--alert {
  color: #ffd6bc;
  background: rgba(96, 39, 5, 0.42);
  border-color: rgba(255, 160, 87, 0.26);
}

.logs-type--success {
  color: #d5ffe9;
  background: rgba(14, 98, 63, 0.34);
  border-color: rgba(84, 228, 161, 0.26);
}

.logs-type--fire {
  color: #ffd7c2;
  background: rgba(104, 24, 10, 0.46);
  border-color: rgba(255, 128, 87, 0.28);
}

.logs-type--default {
  color: #d4ebff;
  background: rgba(22, 63, 95, 0.4);
  border-color: rgba(118, 194, 255, 0.22);
}

.logs-content-cell strong,
.logs-content-cell span,
.logs-handle-cell strong,
.logs-handle-cell span {
  display: block;
}

.logs-content-cell strong,
.logs-handle-cell strong {
  color: #f4fbff;
  line-height: 1.6;
  font-weight: 600;
}

.logs-content-cell span,
.logs-handle-cell span {
  margin-top: 6px;
  color: #7fa6c6;
  font-size: 12px;
}

.logs-thumb {
  width: 92px;
  height: 58px;
  object-fit: cover;
  border-radius: 12px;
  cursor: pointer;
  border: 1px solid rgba(102, 187, 255, 0.18);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.logs-thumb:hover {
  transform: translateY(-2px);
  border-color: rgba(120, 210, 255, 0.34);
  box-shadow: 0 12px 22px rgba(0, 0, 0, 0.22);
}

.logs-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.logs-actions ::v-deep .el-button + .el-button {
  margin-left: 0;
}

.logs-pagination {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 8px 4px;
  flex-wrap: wrap;
}

.logs-pagination__summary {
  color: #8fb5d6;
  font-size: 13px;
}

.logs-pagination ::v-deep .el-pagination {
  padding: 0;
  color: #d4ebff;
}

.logs-pagination ::v-deep .el-pagination.is-background .btn-next,
.logs-pagination ::v-deep .el-pagination.is-background .btn-prev,
.logs-pagination ::v-deep .el-pagination.is-background .el-pager li {
  background: rgba(10, 36, 58, 0.88);
  color: #d4ebff;
  border-radius: 10px;
}

.logs-pagination ::v-deep .el-pagination.is-background .el-pager li.active {
  background: linear-gradient(135deg, #4da8ff 0%, #308ef2 100%);
  color: #ffffff;
}

.logs-pagination ::v-deep .el-select .el-input__inner {
  height: 32px;
  border-radius: 10px;
  background: rgba(10, 36, 58, 0.88);
  border-color: rgba(95, 187, 255, 0.18);
  color: #d4ebff;
}

.logs-preview {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(220px, 0.8fr);
  gap: 18px;
  align-items: start;
}

.logs-preview img {
  width: 100%;
  border-radius: 16px;
  border: 1px solid rgba(95, 187, 255, 0.14);
}

.logs-preview__meta {
  padding: 18px;
  border-radius: 16px;
  background: rgba(7, 31, 51, 0.76);
}

.logs-preview__meta h4,
.logs-preview__meta p {
  margin: 0;
}

.logs-preview__meta h4 {
  color: #f4fbff;
  font-size: 22px;
  margin-bottom: 14px;
}

.logs-preview__meta p {
  color: #9dc1df;
  line-height: 1.8;
}

.logs-preview__meta p + p {
  margin-top: 4px;
}

.logs-form-dialog__hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 16px;
  margin-bottom: 22px;
  padding: 20px 22px;
  border-radius: 22px;
  background:
    radial-gradient(circle at top right, rgba(77, 168, 255, 0.18), transparent 30%),
    linear-gradient(135deg, rgba(10, 39, 62, 0.94), rgba(6, 24, 39, 0.92));
  border: 1px solid rgba(95, 187, 255, 0.14);
  box-shadow: inset 0 0 0 1px rgba(9, 31, 49, 0.48);
}

.logs-form-dialog__hero-main p,
.logs-form-dialog__hero-main h4,
.logs-form-dialog__hero-main span,
.logs-form-dialog__hero-badge span,
.logs-form-dialog__hero-badge strong {
  margin: 0;
}

.logs-form-dialog__hero-main p {
  color: #6fd8ff;
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.logs-form-dialog__hero-main h4 {
  margin-top: 10px;
  color: #f5fbff;
  font-size: 24px;
  line-height: 1.2;
}

.logs-form-dialog__hero-main span {
  display: block;
  margin-top: 12px;
  max-width: 520px;
  color: #9dc4e4;
  line-height: 1.8;
}

.logs-form-dialog__hero-badge {
  min-width: 132px;
  padding: 14px 16px;
  align-self: start;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(8, 27, 43, 0.94), rgba(6, 20, 32, 0.92));
  border: 1px solid rgba(95, 187, 255, 0.14);
}

.logs-form-dialog__hero-badge span {
  display: block;
  color: #8baecd;
  font-size: 12px;
}

.logs-form-dialog__hero-badge strong {
  display: block;
  margin-top: 10px;
  color: #f3fbff;
  font-size: 18px;
}

.logs-form {
  margin-top: 6px;
}

.logs-form-section {
  margin-bottom: 18px;
  padding: 18px 20px 14px;
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(8, 31, 50, 0.82), rgba(6, 24, 40, 0.92));
  border: 1px solid rgba(95, 187, 255, 0.12);
  box-shadow: inset 0 0 0 1px rgba(8, 28, 44, 0.42);
}

.logs-form-section--compact {
  margin-bottom: 0;
}

.logs-form-section__title {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.logs-form-section__title p,
.logs-form-section__title strong,
.logs-form-section__title span {
  margin: 0;
}

.logs-form-section__title p {
  color: #7fc9f3;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.logs-form-section__title strong {
  display: block;
  margin-top: 6px;
  color: #f5fbff;
  font-size: 18px;
}

.logs-form-section__title span {
  max-width: 340px;
  color: #8db2d2;
  font-size: 13px;
  line-height: 1.7;
  text-align: right;
}

.logs-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.logs-form-grid--align-start {
  align-items: start;
}

.logs-form ::v-deep .el-form-item {
  margin-bottom: 18px;
}

.logs-form ::v-deep .el-form-item__label {
  color: #d7ecff;
  padding-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
}

.logs-form ::v-deep .el-input__inner,
.logs-form ::v-deep .el-textarea__inner {
  border-radius: 14px;
  border: 1px solid rgba(95, 187, 255, 0.18);
  background: rgba(7, 32, 53, 0.82);
  color: #f6fbff;
}

.logs-form ::v-deep .el-input__inner {
  height: 44px;
}

.logs-form ::v-deep .el-textarea__inner {
  min-height: 112px !important;
  padding: 12px 14px;
  padding-bottom: 34px;
  line-height: 1.7;
  resize: none;
}

.logs-form ::v-deep .el-textarea .el-input__count {
  bottom: 10px;
  right: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(8, 30, 48, 0.94);
  color: #8eb6d8;
  line-height: 1.5;
  box-shadow: inset 0 0 0 1px rgba(95, 187, 255, 0.14);
}

.logs-form ::v-deep .el-textarea__inner::-webkit-resizer {
  background: transparent;
}

.logs-form ::v-deep .el-input__inner::placeholder,
.logs-form ::v-deep .el-textarea__inner::placeholder {
  color: #83a7c8;
}

.logs-form ::v-deep .el-input__suffix,
.logs-form ::v-deep .el-input__suffix-inner,
.logs-form ::v-deep .el-input__icon {
  color: #8eb5d6;
}

.logs-form ::v-deep .el-input__inner:hover,
.logs-form ::v-deep .el-input.is-active .el-input__inner,
.logs-form ::v-deep .el-input__inner:focus,
.logs-form ::v-deep .el-textarea__inner:hover,
.logs-form ::v-deep .el-textarea__inner:focus {
  border-color: rgba(97, 177, 255, 0.46);
  background: rgba(9, 37, 60, 0.92);
  box-shadow: 0 0 0 3px rgba(0, 215, 255, 0.08);
}

.logs-form ::v-deep .el-date-editor.el-input,
.logs-form ::v-deep .el-select {
  width: 100%;
}

.logs-image-card {
  padding: 16px;
  border-radius: 18px;
  border: 1px solid rgba(95, 187, 255, 0.16);
  background:
    linear-gradient(180deg, rgba(8, 31, 50, 0.86), rgba(6, 24, 40, 0.92));
  box-shadow: inset 0 0 0 1px rgba(7, 26, 41, 0.44);
}

.logs-image-card span {
  display: block;
  margin-bottom: 12px;
  color: #d7ecff;
  font-size: 14px;
  font-weight: 600;
}

.logs-image-card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid rgba(110, 193, 255, 0.14);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
}

.logs-handle-panel__intro {
  margin-bottom: 18px;
  padding: 16px 18px;
  border-radius: 16px;
  background:
    radial-gradient(circle at top right, rgba(77, 168, 255, 0.12), transparent 28%),
    rgba(7, 31, 51, 0.76);
  border: 1px solid rgba(95, 187, 255, 0.14);
}

.logs-handle-panel__intro h4,
.logs-handle-panel__intro p {
  margin: 0;
}

.logs-handle-panel__intro h4 {
  color: #f4fbff;
  font-size: 18px;
}

.logs-handle-panel__intro p {
  margin-top: 8px;
  color: #9dc1df;
  line-height: 1.7;
}

::v-deep .logs-preview-dialog,
::v-deep .logs-form-dialog {
  background: linear-gradient(180deg, rgba(5, 18, 30, 0.98), rgba(4, 15, 25, 0.98));
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(95, 187, 255, 0.14);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.42);
}

::v-deep .logs-form-dialog .el-dialog__header {
  padding: 22px 26px 18px;
  background:
    radial-gradient(circle at top right, rgba(0, 215, 255, 0.14), transparent 26%),
    linear-gradient(135deg, rgba(7, 29, 46, 0.98), rgba(4, 18, 30, 0.96));
}

::v-deep .logs-form-dialog .el-dialog__title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

::v-deep .logs-preview-dialog .el-dialog__body,
::v-deep .logs-form-dialog .el-dialog__body {
  padding: 22px;
}

::v-deep .logs-form-dialog .el-dialog__footer {
  padding: 18px 22px 24px;
  border-top: 1px solid rgba(95, 187, 255, 0.1);
  background: linear-gradient(180deg, rgba(5, 18, 30, 0.22), rgba(4, 15, 25, 0.68));
}

.logs-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.logs-dialog-actions ::v-deep .el-button {
  min-width: 102px;
  height: 42px;
  border-radius: 14px;
  font-weight: 600;
}

.logs-dialog-actions ::v-deep .el-button--default {
  border-color: rgba(95, 187, 255, 0.16);
  background: rgba(8, 29, 46, 0.88);
  color: #ddf0ff;
}

.logs-dialog-actions ::v-deep .el-button--primary {
  border: none;
  background: linear-gradient(135deg, #55adff 0%, #338ff2 100%);
  box-shadow: 0 12px 24px rgba(43, 133, 232, 0.26);
}

</style>
