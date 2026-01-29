import axios from 'axios'

// http请求拦截器
axios.interceptors.request.use(config => {
  config.headers = {
    'Content-type' : 'multipart/form-data',
    'token':"AAAAAAAAAAAAAAAAA"
  }
  console.log("拦截器")
  console.log(config)
  // console.log({ ...config.data, params: config.params || {} })
  // config.data = { newData: config.data, appid: 'ssdd', key: 'aabbccc' }
  // config.url = 'ssdfsdf/zz'

  return config
})

// http响应拦截器
axios.interceptors.response.use(res => {
  // 关闭loading

  return res//Promise.reject(res)
})
