export interface MenuChild {
  name: string
  url: string
}

export interface MenuItem {
  icon: string
  name: string
  children: MenuChild[]
}

export interface RouteMetaItem {
  title: string
  icon?: string
  menuGroup?: string
  keepAlive?: boolean
}
