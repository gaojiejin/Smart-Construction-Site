<template>
  <div class="sidebar-nav">
    <div class="sidebar-brand">
      <div class="sidebar-brand__icon">
        <img class="sidebar-brand__logo" :src="logoSrc" alt="智慧工地图标">
      </div>
      <div>
        <p class="sidebar-brand__eyebrow">Smart Site</p>
        <h1>智慧工地</h1>
      </div>
    </div>

    <el-menu
      :default-active="$route.path"
      class="sidebar-menu"
      background-color="transparent"
      text-color="#88a6c8"
      active-text-color="#00d7ff"
      router
    >
      <el-menu-item index="/dashboard/drone-monitor">
        <i class="el-icon-video-camera-solid"></i>
        <span slot="title">无人机监控</span>
      </el-menu-item>
      <el-menu-item index="/dashboard/detection-logs">
        <i class="el-icon-document-copy"></i>
        <span slot="title">检测记录</span>
      </el-menu-item>
    </el-menu>

  </div>
</template>

<script>
const logoSrc = `${process.env.BASE_URL}智慧工地2.svg`

export default {
  name: 'SidebarNav',
  data () {
    return {
      logoSrc
    }
  }
}
</script>

<style scoped>
.sidebar-nav {
  height: 100%;
  padding: 28px 22px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.sidebar-brand__icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, rgba(0, 215, 255, 0.24), rgba(66, 109, 255, 0.35));
  border: 1px solid rgba(111, 225, 255, 0.3);
  box-shadow: inset 0 0 18px rgba(0, 215, 255, 0.18);
}

.sidebar-brand__logo {
  width: 30px;
  height: 30px;
  display: block;
  object-fit: contain;
}

.sidebar-brand__eyebrow {
  margin: 0 0 4px;
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #4cc8ff;
}

.sidebar-brand h1 {
  margin: 0;
  color: #f2f7ff;
  font-size: 21px;
  font-weight: 700;
}
.sidebar-status p,
.sidebar-status span {
  margin: 0;
}

.sidebar-status p {
  color: #f5fbff;
  font-size: 14px;
}

.sidebar-status span {
  color: #86a7c7;
  font-size: 12px;
}

.sidebar-menu {
  border-right: none;
  padding: 8px 0;
}

.sidebar-menu ::v-deep .el-menu-item {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px !important;
  margin-bottom: 8px;
  border-radius: 16px;
  border: 1px solid transparent;
  background: linear-gradient(135deg, rgba(7, 30, 49, 0.2), rgba(6, 22, 36, 0.04));
  font-size: 15px;
  height: 52px;
  line-height: 52px;
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.sidebar-menu ::v-deep .el-menu-item::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(0, 215, 255, 0.16), rgba(77, 168, 255, 0.05));
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}

.sidebar-menu ::v-deep .el-menu-item i {
  position: relative;
  z-index: 1;
  width: 34px;
  height: 34px;
  margin-right: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: rgba(8, 33, 52, 0.72);
  box-shadow: inset 0 0 0 1px rgba(95, 187, 255, 0.08);
  color: inherit;
  transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
}

.sidebar-menu ::v-deep .el-menu-item span {
  position: relative;
  z-index: 1;
}

.sidebar-menu ::v-deep .el-menu-item:hover {
  color: #f4fbff !important;
  transform: translateX(4px);
  border-color: rgba(95, 187, 255, 0.18);
  background: linear-gradient(90deg, rgba(12, 49, 77, 0.82), rgba(7, 29, 47, 0.48));
  box-shadow: 0 14px 24px rgba(1, 11, 21, 0.26);
}

.sidebar-menu ::v-deep .el-menu-item:hover::before {
  opacity: 1;
}

.sidebar-menu ::v-deep .el-menu-item:hover i {
  transform: translateY(-1px);
  background: linear-gradient(135deg, rgba(0, 215, 255, 0.24), rgba(77, 132, 255, 0.2));
  box-shadow: inset 0 0 0 1px rgba(111, 225, 255, 0.22);
}

.sidebar-menu ::v-deep .el-menu-item.is-active {
  color: #f8fdff !important;
  background: linear-gradient(90deg, rgba(0, 215, 255, 0.2), rgba(54, 96, 255, 0.16));
  border-color: rgba(0, 215, 255, 0.2);
  box-shadow: 0 16px 28px rgba(1, 12, 22, 0.3), inset 0 0 0 1px rgba(0, 215, 255, 0.18);
}

.sidebar-menu ::v-deep .el-menu-item.is-active::before {
  opacity: 1;
}

.sidebar-menu ::v-deep .el-menu-item.is-active i {
  background: linear-gradient(135deg, rgba(0, 215, 255, 0.28), rgba(77, 132, 255, 0.24));
  box-shadow: inset 0 0 0 1px rgba(111, 225, 255, 0.24), 0 10px 18px rgba(0, 0, 0, 0.16);
}

.sidebar-footer {
  margin-top: auto;
  display: grid;
  gap: 14px;
}

.sidebar-footer__card {
  padding: 16px;
  border-radius: 18px;
  background: linear-gradient(145deg, rgba(13, 38, 61, 0.92), rgba(6, 22, 36, 0.95));
  border: 1px solid rgba(72, 143, 255, 0.12);
}

.sidebar-footer__card p,
.sidebar-footer__card strong {
  margin: 0;
}

.sidebar-footer__card p {
  color: #86a7c7;
  font-size: 12px;
}

.sidebar-footer__card strong {
  display: inline-block;
  margin-top: 8px;
  color: #e9f7ff;
  font-size: 17px;
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(1.25);
    opacity: 0.65;
  }
}

</style>
