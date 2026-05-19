import request from '@/api/request'

export function getUser(data: { userName: string; password: string }) {
  return request({
    method: 'post',
    backend: 'url1',
    url: '/GetUser',
    data: {
      userName: data.userName,
      password: data.password,
    },
  })
}

export function login(data: { userName: string; passWord: string }) {
  return request({
    method: 'post',
    backend: 'url2',
    url: '/login',
    data: {
      userName: data.userName,
      passWord: data.passWord,
    },
  })
}

export function verifyToken(data: { token: string; publicKey: string; url: string }) {
  return request({
    method: 'post',
    backend: 'url5',
    url: '/cdruser/auth/check/token',
    data: {
      token: data.token,
      publicKey: data.publicKey,
      url: data.url,
    },
  })
}
