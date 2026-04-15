<template>
  <div id="app">
    <transition name="app-fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<style>
#app {
  min-height: 100vh;
}

.app-fade-enter-active,
.app-fade-leave-active {
  transition: opacity 0.35s ease;
}

.app-fade-enter,
.app-fade-leave-to {
  opacity: 0;
}
</style>
