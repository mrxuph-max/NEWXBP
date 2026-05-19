import request from '@/api/request'

export function getProjectSet() {
  return request({
    method: 'post',
    backend: 'url2',
    url: '/getProjectSet',
    data: {},
  })
}
