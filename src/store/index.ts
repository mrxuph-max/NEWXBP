import { defineStore } from 'pinia'
import Cookies from 'js-cookie'
import { ElMessage } from 'element-plus'
import { AESUtils } from '@/utils/crypto'
import { initMenu } from '@/config/menu'
import { roleApi } from '@/api'
import router from '@/router'
import type { MenuItem, RouteMetaItem } from '@/types/menu'
import type { TagItem } from '@/types/tags'
import type { ThirdPermission, UserInfo } from '@/types/user'
import type { RouteRecordRaw } from 'vue-router'

function getRouterByMenu(menu: MenuItem[]): RouteRecordRaw {
  const routeMap: Record<string, () => Promise<unknown>> = {
    '系统管理': () => import('@/views/SystemInfo.vue'),
    '服务管理': () => import('@/views/ServicePart/App.vue'),
    '平台资源管理': () => import('@/views/ResourceInfo.vue'),
    '名称Logo配置': () => import('@/views/HospitalLogoConfig.vue'),
    '数据源管理': () => import('@/views/DataBaseInfo.vue'),
    '订阅管理': () => import('@/views/SubInfo.vue'),
    '消息检索': () => import('@/views/EnsLog.vue'),
    '服务器IP配置': () => import('@/views/IpInfo.vue'),
    '数据脱敏管理': () => import('@/views/fnPage.vue'),
    '消息检索配置': () => import('@/views/EnsLogConfigure.vue'),
    '路由规则管理': () => import('@/views/RouteRuleConfigure.vue'),
    'Hl7消息转换': () => import('@/views/Hl7v2ToXml.vue'),
    '主数据字典': () => import('@/views/MasterInfo/MasterIndex.vue'),
    '主数据订阅': () => import('@/views/MasterInfo/MasterSubSys.vue'),
    '主数据日志': () => import('@/views/MasterInfo/MdmLog.vue'),
    '数据管理': () => import('@/views/MasterInfo/MdmDataManage.vue'),
    '闭环订阅': () => import('@/views/Close/CloseSubscribe.vue'),
    '闭环字典': () => import('@/views/Close/CloseDict.vue'),
    '事件字典': () => import('@/views/Close/CloseEventDict.vue'),
    '闭环日志检索': () => import('@/views/Close/CloseEnsLog.vue'),
    '互联互通消息检索': () => import('@/views/HLHT/HLHTLogInfo.vue'),
    '综合服务监控': () => import('@/views/BiDesign/BIComAnalysis.vue'),
    '角色管理': () => import('@/views/UserManage/Role.vue'),
    '用户管理': () => import('@/views/UserManage/User.vue'),
    '互联互通服务管理': () => import('@/views/HLHT/HLHTServiceInfo.vue'),
    '互联互通数据列表': () => import('@/views/HLHT/HLHTDataList.vue'),
    '互联互通数据选择': () => import('@/views/HLHT/HLHTPatInfo.vue'),
    '互联互通耗时分析': () => import('@/views/BiDesign/HLHTTimeShow.vue'),
    '互联互通系统管理': () => import('@/views/HLHT/HLHTSystemdict.vue'),
    '互联互通系统订阅': () => import('@/views/HLHT/HLHTSystemSub.vue'),
    '互联互通性能分析': () => import('@/views/BiDesign/HLHTCountShow.vue'),
  }

  const children: RouteRecordRaw[] = []
  for (const group of menu) {
    for (const item of group.children) {
      const loader = routeMap[item.name]
      if (loader) {
        children.push({
          path: item.url,
          component: loader,
        })
      }
    }
  }

  return {
    path: '/homePage',
    name: 'homePage',
    component: () => import('@/views/HomePage.vue'),
    children,
  }
}

export const useAppStore = defineStore('app', {
  state: () => ({
    mdmInfo: {} as Record<string, unknown>,
    hsptInfo: {} as Record<string, unknown>,
    tags: [] as TagItem[],
    ensConfDraw: false,
    perOpFlag: '',
    collVisible: false,
    menu: [] as MenuItem[],
    user: '' as string,
    loginFlag: false,
    thirdPermission: {
      resendFlag: false,
      serviceFlag: false,
    } as ThirdPermission,
  }),

  actions: {
    setCollVisible(val: boolean) {
      this.collVisible = val
    },
    setOpFlag(val: string) {
      this.perOpFlag = val
    },
    setEnsConfDraw(val: boolean) {
      this.ensConfDraw = val
    },
    setMdmInfo(val: Record<string, unknown>) {
      this.mdmInfo = val
    },
    setHsptInfo(val: Record<string, unknown>) {
      this.hsptInfo = val
    },
    pushTags(val: TagItem) {
      const result = this.tags.findIndex((item) => item.name === val.name)
      if (result === -1) {
        this.tags.push(val)
      }
    },
    closeTab(val: TagItem) {
      const index = this.tags.findIndex((item) => item.name === val.name)
      if (index !== -1) {
        this.tags.splice(index, 1)
      }
    },
    clearTagsView() {
      this.tags = []
    },
    changeIsShow() {
      this.collVisible = !this.collVisible
    },
    async setMenu() {
      if (this.user === '') {
        this.user = Cookies.get('user') || ''
      }
      if (this.user === '') return

      if (this.user === '_system') {
        this.thirdPermission.resendFlag = true
        this.thirdPermission.serviceFlag = true
        this.menu = initMenu
        const dynamicRoute = getRouterByMenu(initMenu)
        router.addRoute(dynamicRoute)
        Cookies.set('menu', AESUtils.encrypt(JSON.stringify(this.menu)))
        this.loginFlag = true
        router.push({ path: '/homepage' })
      } else {
        try {
          const res = await roleApi.getPressByUser({ userName: this.user })
          const data = res.data as { code: number; message: string; data: { otherPermiss: string; menu: string } }
          if (data.code === 0) {
            const thirdList: { name: string; value: string }[] = JSON.parse(
              AESUtils.decrypt(data.data.otherPermiss),
            )
            thirdList.forEach((element) => {
              if (element.name === '重发权限' && element.value === '1') {
                this.thirdPermission.resendFlag = true
              } else if (element.name === '服务权限' && element.value === '1') {
                this.thirdPermission.serviceFlag = true
              }
            })

            this.menu = JSON.parse(AESUtils.decrypt(data.data.menu)).filter(
              (item: MenuItem) => item.children.length !== 0,
            )
            Cookies.set('menu', data.data.menu)

            const dynamicRoute = getRouterByMenu(this.menu)
            router.addRoute(dynamicRoute)
            this.loginFlag = true

            const routeStr = JSON.stringify(dynamicRoute)
            if (!routeStr.includes('/systemInfo')) {
              router.push({ path: this.menu[0].children[0].url })
            } else {
              router.push({ path: '/systemInfo' })
            }
          } else {
            ElMessage.error(data.message)
            this.clearMenu()
          }
        } catch {
          this.clearMenu()
        }
      }
    },
    getMenu() {
      const encrypted = Cookies.get('menu')
      if (encrypted) {
        this.menu = JSON.parse(AESUtils.decrypt(encrypted))
      }
    },
    clearMenu() {
      this.menu = []
      this.user = ''
      Cookies.remove('menu')
      Cookies.remove('user')
      this.tags = []
      this.thirdPermission.resendFlag = false
      this.thirdPermission.serviceFlag = false
      this.loginFlag = false
    },
    addUser(val: string) {
      this.user = val
      Cookies.set('user', val)
    },
  },
})
