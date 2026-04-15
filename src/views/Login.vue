<template>
  <div class="login-page" :style="{ backgroundImage: `url(${loginBackground})` }">
    <div class="login-page__overlay"></div>

    <div class="login-page__viewport" :style="viewportStyle">
      <section class="login-card">
        <div class="login-card__intro">
          <p class="login-card__eyebrow">SMART CONSTRUCTION SAFETY COMMAND</p>
          <h1>智慧工地管理系统</h1>
          <span>无人机巡检、风险识别、记录追踪一体化</span>
        </div>

        <el-form
          ref="loginForm"
          :model="form"
          :rules="rules"
          label-position="top"
          class="login-form"
        >
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入管理员账号"
              autocomplete="username"
              clearable
            />
          </el-form-item>

          <el-form-item label="密码" prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入登录密码"
              autocomplete="current-password"
              show-password
              @keyup.enter.native="handleLogin"
            />
          </el-form-item>

          <el-button
            class="login-form__button"
            type="primary"
            :loading="loading"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登录系统' }}
          </el-button>
        </el-form>
      </section>
    </div>
  </div>
</template>

<script>
import loginBackground from '@/assets/images/login-background.svg'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

export default {
  name: 'LoginView',
  data () {
    return {
      loginBackground,
      loading: false,
      resizeFrame: null,
      screenScale: 1,
      form: {
        username: 'admin',
        password: '123456'
      },
      rules: {
        username: [
          {
            required: true,
            message: '请输入用户名',
            trigger: 'blur'
          }
        ],
        password: [
          {
            required: true,
            message: '请输入密码',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  computed: {
    viewportStyle () {
      return {
        transform: `translate(-50%, -50%) scale(${this.screenScale})`
      }
    }
  },
  mounted () {
    this.syncScreenScale()
    window.addEventListener('resize', this.handleResize)
  },
  beforeDestroy () {
    window.removeEventListener('resize', this.handleResize)

    if (this.resizeFrame) {
      window.cancelAnimationFrame(this.resizeFrame)
      this.resizeFrame = null
    }
  },
  methods: {
    syncScreenScale () {
      const viewportWidth = window.innerWidth || DESIGN_WIDTH
      const viewportHeight = window.innerHeight || DESIGN_HEIGHT
      const nextScale = Math.min(viewportWidth / DESIGN_WIDTH, viewportHeight / DESIGN_HEIGHT)

      this.screenScale = Number(nextScale.toFixed(4))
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
    handleLogin () {
      this.$refs.loginForm.validate((valid) => {
        if (!valid || this.loading) {
          return
        }

        this.loading = true

        window.setTimeout(() => {
          window.localStorage.setItem('smart-site-auth', 'true')
          this.loading = false
          this.$message.success('登录成功，正在进入智慧工地指挥中心')
          this.$router.push('/dashboard/drone-monitor')
        }, 900)
      })
    }
  }
}
</script>

<style scoped>
.login-page {
  position: relative;
  width: 100vw;
  height: 100vh;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  overflow: hidden;
}

.login-page__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, rgba(5, 18, 29, 0.86), rgba(3, 13, 21, 0.56)),
    radial-gradient(circle at top left, rgba(0, 215, 255, 0.22), transparent 30%),
    radial-gradient(circle at bottom right, rgba(34, 83, 255, 0.2), transparent 24%);
}

.login-page__viewport {
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  width: 1920px;
  height: 1080px;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
}

.login-card {
  position: relative;
  z-index: 1;
  width: 470px;
  padding: 42px 38px 36px;
  border-radius: 30px;
  background: linear-gradient(180deg, rgba(7, 23, 38, 0.92), rgba(5, 19, 31, 0.86));
  border: 1px solid rgba(115, 196, 255, 0.22);
  box-shadow: 0 26px 64px rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(14px);
}

.login-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(180deg, rgba(125, 214, 255, 0.22), rgba(125, 214, 255, 0.04));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

.login-card__intro {
  margin-bottom: 32px;
  text-align: center;
}

.login-card__eyebrow {
  margin: 0 0 14px;
  color: #64d7ff;
  font-size: 12px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.login-card__intro h1 {
  margin: 0;
  color: #f4fbff;
  font-size: 34px;
  line-height: 1.2;
}

.login-card__intro span {
  display: block;
  max-width: 320px;
  margin: 14px auto 0;
  color: #9abbd9;
  line-height: 1.75;
  font-size: 15px;
}

.login-form {
  margin-top: 6px;
}

.login-form ::v-deep .el-form-item {
  margin-bottom: 22px;
}

.login-form ::v-deep .el-form-item__label {
  color: #d7ecff;
  padding-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
}

.login-form ::v-deep .el-input__inner {
  height: 52px;
  padding: 0 18px;
  border-radius: 16px;
  border: 1px solid rgba(97, 177, 255, 0.18);
  background: rgba(7, 32, 53, 0.82);
  color: #f6fbff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.login-form ::v-deep .el-input__inner::placeholder {
  color: #83a7c8;
}

.login-form ::v-deep .el-input__suffix,
.login-form ::v-deep .el-input__suffix-inner,
.login-form ::v-deep .el-input__icon {
  color: #8eb5d6;
}

.login-form ::v-deep .el-input__inner:hover,
.login-form ::v-deep .el-input.is-active .el-input__inner,
.login-form ::v-deep .el-input__inner:focus {
  border-color: rgba(97, 177, 255, 0.46);
  background: rgba(9, 37, 60, 0.92);
  box-shadow: 0 0 0 3px rgba(0, 215, 255, 0.08);
}

.login-form__button {
  width: 100%;
  height: 52px;
  margin-top: 8px;
  border: none;
  border-radius: 16px;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, #58a9ff 0%, #3b90f0 100%);
  box-shadow: 0 14px 26px rgba(52, 137, 241, 0.26);
}

.login-form__button:hover,
.login-form__button:focus {
  background: linear-gradient(135deg, #6db5ff 0%, #4a9dfa 100%);
  box-shadow: 0 16px 28px rgba(52, 137, 241, 0.32);
}
</style>
