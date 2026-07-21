import request from "./request.js";

export function getTableData() {
    return request({
        url: '/home/getTableData',
        method: 'get',
        data: {},
        mock: false, // 是否开启mock模式
    })
}
export function getCountData() {
    return request({
        url: '/home/getCountData',
        method: 'get',
        data: {},
        mock: false, // 是否开启mock模式
    })
}
export function getChartData() {
    return request({
        url: '/home/getChartData',
        method: 'get',
        data: {},
        mock: false, // 是否开启mock模式
    })
}

export function getUserData(data) {
    return request({
        url: '/user',
        // url: '/user/getUserData',
        method: 'get',
        data: data,
        mock: false, // 是否开启mock模式
    })
}

export function addUser(params) {
    return request({
        url: '/user/addUser',
        method: 'post',
        data: params
    })
}


export function editUser(params) {
    return request({
        url: '/user/editUser',
        method: 'post',
        data: params
    })
}

export function deleteUser(params) {
    return request({
        url: '/user/deleteUser',
        method: 'post',
        data: params,
        mock: false, // 是否开启mock模式
    })
}

export function getMenu(params) {
    return request({
        url: '/permission/getMenu',
        method: 'post',
        data: params
    })
}