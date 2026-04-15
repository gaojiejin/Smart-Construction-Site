<template>
  <header class="topbar-user">
    <div>
      <p class="topbar-user__eyebrow">智慧工地可视化平台</p>
      <h2>{{ title }}</h2>
    </div>

    <div class="topbar-user__actions">
      <div class="topbar-user__profile">
        <div>
          <p>超级管理员</p>
        </div>
      </div>

      <el-button type="primary" size="small"  @click="logout">
        退出登录
      </el-button>
    </div>
  </header>
</template>

<script>
const formatDateTime = (date) => {
  const pad = (value) => String(value).padStart(2, '0')

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

export default {
  name: 'TopbarUser',
  props: {
    title: {
      type: String,
      default: '智慧工地管理系统'
    }
  },
  data () {
    return {
      now: formatDateTime(new Date()),
      timer: null
    }
  },
  mounted () {
    this.timer = window.setInterval(() => {
      this.now = formatDateTime(new Date())
    }, 1000)
  },
  beforeDestroy () {
    window.clearInterval(this.timer)
  },
  methods: {
    logout () {
      window.localStorage.removeItem('smart-site-auth')
      this.$message.success('已退出当前账号')
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.topbar-user {
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-bottom: 1px solid rgba(120, 189, 255, 0.12);
  background: rgba(4, 18, 31, 0.72);
  backdrop-filter: blur(18px);
}

.topbar-user__eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  color: #6da7d8;
  letter-spacing: 0.14em;
}

.topbar-user h2 {
  margin: 0;
  color: #eff8ff;
  font-size: 28px;
  font-weight: 700;
}

.topbar-user__actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.topbar-user__clock,
.topbar-user__profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 16px;
  background: rgba(8, 32, 52, 0.72);
  border: 1px solid rgba(92, 186, 255, 0.12);
}

.topbar-user__clock {
  color: #b7d4f0;
  font-size: 13px;
}

.topbar-user__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #04121e;
  font-weight: 700;
  background: linear-gradient(135deg, #51e7ff, #6aa8ff);
}

.topbar-user__profile p,
.topbar-user__profile span {
  margin: 0;
}

.topbar-user__profile p {
  color: #f3faff;
  font-size: 14px;
}

.topbar-user__profile span {
  color: #84a8c9;
  font-size: 12px;
}
</style>
