<template>
  <div class="layout-stage">
    <div class="layout-shell" :style="layoutStyle">
      <aside class="layout-shell__sidebar">
        <sidebar-nav />
      </aside>

      <section class="layout-shell__main">
        <topbar-user :title="pageTitle" />

        <main class="layout-shell__content">
          <transition name="fade-transform" mode="out-in">
            <router-view />
          </transition>
        </main>
      </section>
    </div>
  </div>
</template>

<script>
import SidebarNav from './SidebarNav.vue'
import TopbarUser from './TopbarUser.vue'

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

export default {
  name: 'AppLayout',
  components: {
    SidebarNav,
    TopbarUser
  },
  data () {
    return {
      layoutWidth: DESIGN_WIDTH,
      layoutHeight: DESIGN_HEIGHT,
      resizeFrame: null,
      screenScale: 1
    }
  },
  computed: {
    layoutStyle () {
      return {
        width: `${this.layoutWidth}px`,
        height: `${this.layoutHeight}px`,
        transform: `translate(-50%, -50%) scale(${this.screenScale})`
      }
    },
    pageTitle () {
      const current = this.$route.matched[this.$route.matched.length - 1]
      return current && current.meta && current.meta.title ? current.meta.title : '智慧工地管理系统'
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
      this.layoutWidth = Number((viewportWidth / this.screenScale).toFixed(2))
      this.layoutHeight = Number((viewportHeight / this.screenScale).toFixed(2))
    },
    handleResize () {
      if (this.resizeFrame) {
        window.cancelAnimationFrame(this.resizeFrame)
      }

      this.resizeFrame = window.requestAnimationFrame(() => {
        this.resizeFrame = null
        this.syncScreenScale()
      })
    }
  }
}
</script>

<style scoped>
.layout-stage {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background:
    radial-gradient(circle at top right, rgba(0, 199, 255, 0.18), transparent 28%),
    radial-gradient(circle at left bottom, rgba(31, 74, 255, 0.16), transparent 24%),
    linear-gradient(135deg, #071726 0%, #091f33 48%, #05111d 100%);
}

.layout-shell {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 1920px;
  height: 1080px;
  display: flex;
  overflow: hidden;
  transform-origin: center center;
  background:
    radial-gradient(circle at top right, rgba(0, 199, 255, 0.18), transparent 28%),
    radial-gradient(circle at left bottom, rgba(31, 74, 255, 0.16), transparent 24%),
    linear-gradient(135deg, #071726 0%, #091f33 48%, #05111d 100%);
}

.layout-shell__sidebar {
  width: 278px;
  flex: 0 0 278px;
  border-right: 1px solid rgba(120, 189, 255, 0.12);
  background: rgba(5, 17, 29, 0.82);
  backdrop-filter: blur(16px);
}

.layout-shell__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}

.layout-shell__content {
  flex: 1;
  padding: 24px;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
</style>
