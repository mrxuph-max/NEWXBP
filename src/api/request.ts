import axios from 'axios'
import type { BackendKey } from '@/types/api'

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    backend?: BackendKey
  }
}

function getConfigUrl(key: string): { baseURL: string } {
  const map: Record<string, { baseURL: string } | undefined> = {
    ipConfigUrl: window.ipConfigUrl,
    mainConfigUrl: window.mainConfigUrl,
    javaConfigUrl: window.javaConfigUrl,
    closeConfigUrl: window.closeConfigUrl,
    cdrConfigUrl: window.cdrConfigUrl,
    hlhtConfigUrl1: window.hlhtConfigUrl1,
  }
  return map[key] ?? { baseURL: '' }
}

const backendMap: Record<BackendKey, string> = {
  url1: getConfigUrl('ipConfigUrl').baseURL,
  url2: getConfigUrl('javaConfigUrl').baseURL,
  url3: getConfigUrl('mainConfigUrl').baseURL,
  url4: getConfigUrl('closeConfigUrl').baseURL,
  url5: getConfigUrl('cdrConfigUrl').baseURL,
  url6: getConfigUrl('hlhtConfigUrl1').baseURL,
}

const request = axios.create({
  baseURL: '',
  timeout: 60000,
})

request.interceptors.request.use((config) => {
  if (config.backend) {
    config.baseURL = backendMap[config.backend]
  }
  return config
})

request.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.removeItem('token')
      window.location.reload()
    }
    return Promise.reject(error)
  },
)

export default request
