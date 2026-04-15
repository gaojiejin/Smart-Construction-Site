import Vue from 'vue'
import Router from 'vue-router'

import Login from '@/views/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import DroneMonitor from '@/views/DroneMonitor.vue'
import DetectionLogs from '@/views/DetectionLogs.vue'
import DroneOperationPlatform from '@/views/DroneOperationPlatform.vue'
import DroneOperationPlatform2 from '@/views/DroneOperationPlatform2.vue'

Vue.use(Router)

const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: {
        title: '登录'
      }
    },
    {
      path: '/drone-operation-platform',
      name: 'DroneOperationPlatform',
      component: DroneOperationPlatform,
      meta: {
        title: '无人机操作平台',
        requiresAuth: true
      }
    },
    {
      path: '/drone-operation-platform-2',
      name: 'DroneOperationPlatform2',
      component: DroneOperationPlatform2,
      meta: {
        title: '无人机操作平台2',
        requiresAuth: true
      }
    },
    {
      path: '/dashboard',
      component: Dashboard,
      redirect: '/dashboard/drone-monitor',
      meta: {
        requiresAuth: true
      },
      children: [
        {
          path: 'drone-monitor',
          name: 'DroneMonitor',
          component: DroneMonitor,
          meta: {
            title: '无人机监控',
            requiresAuth: true
          }
        },
        {
          path: 'detection-logs',
          name: 'DetectionLogs',
          component: DetectionLogs,
          meta: {
            title: '检测记录',
            requiresAuth: true
          }
        }
      ]
    },
    {
      path: '*',
      redirect: '/login'
    }
  ]
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = window.localStorage.getItem('smart-site-auth') === 'true'
  const routeTitle = to.meta.title ? `${to.meta.title} - 智慧工地管理系统` : '智慧工地管理系统'

  document.title = routeTitle

  if (to.matched.some((record) => record.meta.requiresAuth) && !isAuthenticated) {
    next('/login')
    return
  }

  if (to.path === '/login' && isAuthenticated) {
    next('/dashboard/drone-monitor')
    return
  }

  next()
})

export default router
