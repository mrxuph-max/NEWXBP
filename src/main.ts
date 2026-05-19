import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as echarts from 'echarts'
import App from './App.vue'
import router from './router'
import { useAppStore } from './store'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(ElementPlus, { size: 'small' })

app.config.globalProperties.$echarts = echarts

app.mount('#app')

router.isReady().then(() => {
  const store = useAppStore()
  store.setMenu()
})
