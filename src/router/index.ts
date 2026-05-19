import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

export const staticRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/homepage',
    redirect: '/systemInfo',
  },
  {
    path: '/login',
    component: () => import('@/views/Login.vue'),
  },
  {
    path: '/homePage',
    component: () => import('@/views/HomePage.vue'),
  },
  {
    path: '/config/enslog',
    component: () => import('@/views/EnsLog.vue'),
  },
  {
    path: '/config/closeEnslog',
    component: () => import('@/views/Close/CloseEnsLog.vue'),
  },
  {
    path: '/systemInfo',
    component: () => import('@/views/SystemInfo.vue'),
  },
  {
    path: '/ServiceApp',
    component: () => import('@/views/ServicePart/App.vue'),
    children: [
      {
        path: '/serviceinfo',
        component: () => import('@/views/ServiceInfoByCard.vue'),
      },
      {
        path: '/addChildService',
        name: 'addChildService',
        component: () => import('@/views/ServicePart/AddChildService.vue'),
      },
    ],
  },
  {
    path: '/resourceinfo',
    component: () => import('@/views/ResourceInfo.vue'),
  },
  {
    path: '/hospitalLogoConfig',
    component: () => import('@/views/HospitalLogoConfig.vue'),
  },
  {
    path: '/databaseinfo',
    component: () => import('@/views/DataBaseInfo.vue'),
  },
  {
    path: '/subinfo',
    component: () => import('@/views/SubInfo.vue'),
  },
  {
    path: '/enslog',
    component: () => import('@/views/EnsLog.vue'),
  },
  {
    path: '/IpInfo',
    component: () => import('@/views/IpInfo.vue'),
  },
  {
    path: '/fnPage',
    component: () => import('@/views/fnPage.vue'),
  },
  {
    path: '/ensLogConfigure',
    component: () => import('@/views/EnsLogConfigure.vue'),
  },
  {
    path: '/routeRuleConfigure',
    component: () => import('@/views/RouteRuleConfigure.vue'),
  },
  {
    path: '/hl7v2ToXml',
    component: () => import('@/views/Hl7v2ToXml.vue'),
  },
  {
    path: '/master',
    component: () => import('@/views/MasterInfo/MasterIndex.vue'),
  },
  {
    path: '/pageHead',
    component: () => import('@/views/MasterInfo/subCompenent/PageHead.vue'),
    children: [
      {
        path: '/mdmSub',
        component: () => import('@/views/MasterInfo/subCompenent/MdmSub.vue'),
      },
      {
        path: '/masterSub',
        component: () => import('@/views/MasterInfo/MasterSubSys.vue'),
      },
    ],
  },
  {
    path: '/mdmLog',
    component: () => import('@/views/MasterInfo/MdmLog.vue'),
  },
  {
    path: '/dataManage',
    component: () => import('@/views/MasterInfo/MdmDataManage.vue'),
  },
  {
    path: '/closesubscribe',
    component: () => import('@/views/Close/CloseSubscribe.vue'),
  },
  {
    path: '/closedict',
    component: () => import('@/views/Close/CloseDict.vue'),
  },
  {
    path: '/eventdict',
    component: () => import('@/views/Close/CloseEventDict.vue'),
  },
  {
    path: '/closeEnslog',
    component: () => import('@/views/Close/CloseEnsLog.vue'),
  },
  {
    path: '/HLHTLogInfo',
    component: () => import('@/views/HLHT/HLHTLogInfo.vue'),
  },
  {
    path: '/biComAnalysis',
    component: () => import('@/views/BiDesign/BIComAnalysis.vue'),
  },
  {
    path: '/roleManage',
    component: () => import('@/views/UserManage/Role.vue'),
  },
  {
    path: '/userManage',
    component: () => import('@/views/UserManage/User.vue'),
  },
  {
    path: '/HLHTServiceInfo',
    component: () => import('@/views/HLHT/HLHTServiceInfo.vue'),
  },
  {
    path: '/hlhtDataList',
    component: () => import('@/views/HLHT/HLHTDataList.vue'),
  },
  {
    path: '/hlhtPatInfo',
    component: () => import('@/views/HLHT/HLHTPatInfo.vue'),
  },
  {
    path: '/hlhtTest',
    component: () => import('@/views/BiDesign/HLHTTimeShow.vue'),
  },
  {
    path: '/hlhtSystemInfo',
    component: () => import('@/views/HLHT/HLHTSystemdict.vue'),
  },
  {
    path: '/hlhtSystemSub',
    component: () => import('@/views/HLHT/HLHTSystemSub.vue'),
  },
  {
    path: '/hlhtPerformance',
    component: () => import('@/views/BiDesign/HLHTCountShow.vue'),
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: staticRoutes,
})

let loginFlag = 0

router.beforeEach((to, _from, next) => {
  if (to.path === '/login') {
    if (loginFlag === 1) {
      sessionStorage.clear()
      window.location.replace('./')
    }
    next()
  } else if (to.path === '/config/enslog') {
    next()
  } else if (to.path === '/config/closeEnslog') {
    next()
  } else {
    loginFlag = 1
    const token = sessionStorage.getItem('token')
    if (token === null || token === '') {
      next('/login')
    } else {
      next()
    }
  }
})

export default router
