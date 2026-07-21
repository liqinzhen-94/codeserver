// 封装请求拦截器和响应拦截器
import axios from 'axios'
import { ElMessage } from "element-plus";
import config from '@/config/index.js'
// 创建axios实例
const service = axios.create({
    baseURL: config.baseApi, // 设置基础URL
    timeout: 5000, // 设置请求超时时间
})

// 请求拦截器
service.interceptors.request.use(
    (config) => {
        // 在发送请求之前做些什么
        return config
    },
    (error) => {
        // 对请求错误做些什么
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    (response) => {
        // 对响应数据做些什么
        const { code, data,msg} = response.data
        if(code === 200) {
            return data
        } else {
            // 处理错误信息
            ElMessage.error(msg || 'Error')
            console.error(msg)
            return Promise.reject(new Error(msg || 'Error'))
        }
        
    },
    (error) => {
        // 对响应错误做些什么
        return Promise.reject(error)
    }
)

function request(options) {
    options.method = options.method || 'get'
    // get请求使用params，post请求使用data
    if (options.method.toLowerCase() === 'get') {
        options.params = options.data
    }
    let isMock = config.mock
    if (typeof options.mock !== 'undefined') {
        isMock = options.mock
    }
    if (config.env === 'prod') {
        service.defaults.baseURL = config.baseApi
    }else{
        service.defaults.baseURL = isMock ? config.mockApi : config.baseApi
    }

    return service(options)
}



export default request