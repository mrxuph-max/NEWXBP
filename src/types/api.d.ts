export type BackendKey = 'url1' | 'url2' | 'url3' | 'url4' | 'url5' | 'url6'

export interface ApiRequestConfig {
  backend: BackendKey
}

export interface ApiResponse<T = unknown> {
  data: {
    code: number
    message: string
    data: T
  }
}

export interface EnsembleListResponse<T = unknown> {
  data: {
    rows: T[]
    total: number
  }
}
