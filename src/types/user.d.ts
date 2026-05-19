export interface UserInfo {
  userName: string
  isSuperAdmin: boolean
}

export interface ThirdPermission {
  resendFlag: boolean
  serviceFlag: boolean
}

export interface HospitalInfo {
  hsptName: string
  versionNo: string
  hsptLogoImg: string
}

export interface LoginResult {
  token: string
}
