import request from '@/api/request'

export function getPressByUser(data: { userName: string }) {
  return request({
    method: 'post',
    backend: 'url2',
    url: '/role/getPressByUser',
    data: { userName: data.userName },
  })
}

export function getRoleName() {
  return request({
    method: 'get',
    backend: 'url2',
    url: '/role/getRoleName',
  })
}
