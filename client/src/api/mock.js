import Mock from "mockjs";
import homeApi from './mockData/home.js'
import userApi from './mockData/user.js'
import permissionApi from './mockData/permission'

Mock.mock(/permission\/getMenu/, "post", permissionApi.getMenu)
Mock.mock(/api\/home\/getTableData/, "get", homeApi.getTableData)
Mock.mock(/api\/home\/getCountData/, "get", homeApi.getCountData)
Mock.mock(/api\/home\/getChartData/, "get", homeApi.getChartData)
// Mock.mock(/api\/user\/getUserData/, "get", userApi.getUserList)
// Mock.mock(/user\/addUser/, "post", userApi.createUser)
// Mock.mock(/api\/user\/deleteUser/, "get", userApi.deleteUser)
// Mock.mock(/api\/user\/editUser/, "post", userApi.updateUser)
