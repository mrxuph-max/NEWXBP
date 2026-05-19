interface ConfigUrl {
  baseURL: string
  publicKey?: string
}

interface Window {
  ipConfigUrl: ConfigUrl
  mainConfigUrl: ConfigUrl
  javaConfigUrl: ConfigUrl
  closeConfigUrl: ConfigUrl
  cdrConfigUrl: ConfigUrl
  hlhtConfigUrl1: ConfigUrl
}
