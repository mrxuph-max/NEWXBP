import type { MenuItem, RouteMetaItem } from '@/types/menu'

export const initMenu: MenuItem[] = [
  {
    icon: 'el-icon-aliicon',
    name: '集成服务管理',
    children: [
      { name: '系统管理', url: '/systemInfo' },
      { name: '订阅管理', url: '/subinfo' },
      { name: '平台资源管理', url: '/resourceinfo' },
      { name: '数据源管理', url: '/databaseinfo' },
      { name: '服务管理', url: '/serviceInfo' },
      { name: '路由规则管理', url: '/routeRuleConfigure' },
      { name: '数据脱敏管理', url: '/fnPage' },
    ],
  },
  {
    icon: 'el-icon-alipingtaixiaoxi',
    name: '平台展示',
    children: [
      { name: '消息检索', url: '/enslog' },
      { name: '消息检索配置', url: '/ensLogConfigure' },
      { name: 'Hl7消息转换', url: '/hl7v2ToXml' },
    ],
  },
  {
    icon: 'el-icon-alizhushuju',
    name: '主数据',
    children: [
      { name: '主数据字典', url: '/master' },
      { name: '主数据订阅', url: '/masterSub' },
      { name: '主数据日志', url: '/mdmLog' },
      { name: '数据管理', url: '/dataManage' },
    ],
  },
  {
    icon: 'el-icon-refresh-right',
    name: '闭环展示',
    children: [
      { name: '闭环订阅', url: '/closesubscribe' },
      { name: '闭环字典', url: '/closedict' },
      { name: '事件字典', url: '/eventdict' },
      { name: '闭环日志检索', url: '/closeEnslog' },
    ],
  },
  {
    icon: 'el-icon-refresh',
    name: '互联互通',
    children: [
      { name: '互联互通服务管理', url: '/HLHTServiceInfo' },
      { name: '互联互通数据选择', url: '/hlhtPatInfo' },
      { name: '互联互通数据列表', url: '/hlhtDataList' },
      { name: '互联互通消息检索', url: '/HLHTLogInfo' },
      { name: '互联互通耗时分析', url: '/hlhtTest' },
      { name: '互联互通性能分析', url: '/hlhtPerformance' },
      { name: '互联互通系统管理', url: '/hlhtSystemInfo' },
      { name: '互联互通系统订阅', url: '/hlhtSystemSub' },
    ],
  },
  {
    icon: 'el-icon-user',
    name: '用户管理',
    children: [
      { name: '用户管理', url: '/userManage' },
      { name: '角色管理', url: '/roleManage' },
    ],
  },
  {
    icon: 'el-icon-pie-chart',
    name: '服务监控',
    children: [
      { name: '综合服务监控', url: '/biComAnalysis' },
    ],
  },
  {
    icon: 'el-icon-setting',
    name: '页面配置',
    children: [
      { name: '服务器IP配置', url: '/IpInfo' },
      { name: '名称Logo配置', url: '/hospitalLogoConfig' },
    ],
  },
]

export const initRouteChildren: RouteMetaItem[] = [
  { title: '系统管理', icon: '', menuGroup: '集成服务管理' },
  { title: '服务管理', icon: '', menuGroup: '集成服务管理' },
  { title: '平台资源管理', icon: '', menuGroup: '集成服务管理' },
  { title: '名称Logo配置', icon: '', menuGroup: '页面配置' },
  { title: '数据源管理', icon: '', menuGroup: '集成服务管理' },
  { title: '订阅管理', icon: '', menuGroup: '集成服务管理' },
  { title: '消息检索', icon: '', menuGroup: '平台展示' },
  { title: '服务器IP配置', icon: '', menuGroup: '页面配置' },
  { title: '数据脱敏管理', icon: '', menuGroup: '集成服务管理' },
  { title: '消息检索配置', icon: '', menuGroup: '平台展示' },
  { title: '路由规则管理', icon: '', menuGroup: '集成服务管理' },
  { title: 'Hl7消息转换', icon: '', menuGroup: '平台展示' },
  { title: '主数据字典', icon: '', menuGroup: '主数据' },
  { title: '主数据订阅', icon: '', menuGroup: '主数据' },
  { title: '主数据日志', icon: '', menuGroup: '主数据' },
  { title: '数据管理', icon: '', menuGroup: '主数据' },
  { title: '闭环订阅', icon: '', menuGroup: '闭环展示' },
  { title: '闭环字典', icon: '', menuGroup: '闭环展示' },
  { title: '事件字典', icon: '', menuGroup: '闭环展示' },
  { title: '闭环日志检索', icon: '', menuGroup: '闭环展示' },
  { title: '互联互通消息检索', icon: '', menuGroup: '互联互通' },
  { title: '综合服务监控', icon: '', menuGroup: '服务监控' },
  { title: '角色管理', icon: '', menuGroup: '用户管理' },
  { title: '用户管理', icon: '', menuGroup: '用户管理' },
  { title: '互联互通服务管理', icon: '', menuGroup: '互联互通' },
  { title: '互联互通数据列表', icon: '', menuGroup: '互联互通' },
  { title: '互联互通数据选择', icon: '', menuGroup: '互联互通' },
  { title: '互联互通耗时分析', icon: '', menuGroup: '互联互通' },
  { title: '互联互通系统管理', icon: '', menuGroup: '互联互通' },
  { title: '互联互通系统订阅', icon: '', menuGroup: '互联互通' },
  { title: '互联互通性能分析', icon: '', menuGroup: '互联互通' },
]
