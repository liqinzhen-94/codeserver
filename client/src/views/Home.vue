<template>
    <el-row class="home" :gutter="20">
        <el-col :span="8">
            <div class="left-card">
                <el-card shadow="hover" class="user-card">
                    <!-- 用户 -->
                    <div class="user">
                        <!-- 头像 -->
                        <img :src="getImageUrl('user')" alt="" class="user" />
                        <!-- 用户信息 -->
                        <div class="user-info">
                            <p class="user-info-admin">Admin</p>
                            <p class="user-info-p">超级管理员</p>
                        </div>


                    </div>
                    <!-- 登录信息 -->
                    <div class="login-info">
                        <p class="login-info-p">上次登录时间：<span>2024-06-01</span></p>
                        <p class="login-info-p">上次登录地点：<span>北京</span> </p>
                    </div>

                </el-card>
                <el-card shadow="hover" class="user-table">
                    <el-table :data="tableData">
                        <el-table-column v-for="(item, index) in tableLabel" :key="index" :prop="index" :label="item">
                        </el-table-column>
                    </el-table>
                </el-card>
            </div>

        </el-col>
        <el-col :span="16">
            <div class="right-card">
                <div class="num">
                    <el-card :body-style="{ display: 'flex', padding: 0 }" v-for="item in countData" :key="item.name">
                        <component :is="item.icon" class="icons" :style="{ background: item.color }"></component>
                        <div class="detail">
                            <p class="num">￥{{ item.value }}</p>
                            <p class="txt">{{ item.name }}</p>
                        </div>
                    </el-card>
                </div>
                <el-card class="top-chart">
                    <div ref="echart" style="height: 100%;">

                    </div>
                </el-card>
                <div class="graph">
                    <el-card>
                        <!-- 重点：内层div接收ref -->
                        <div ref="userEchart" style="height: 100%;"></div>
                    </el-card>
                    <el-card>
                        <div ref="videoEchart" style="height: 100%;"></div>
                    </el-card>
                </div>
            </div>
        </el-col>
    </el-row>
</template>
<script setup lang="ts">
import { ref, getCurrentInstance, onMounted } from 'vue'
// 引入echart
import * as echarts from 'echarts'

const getImageUrl = (user: string) => {
    return new URL(`../assets/images/${user}.png`, import.meta.url).href
}

const tableData = ref([])
const countData = ref([])
const chartData = ref([])
const tableLabel = ref({
    name: "课程",
    todayBuy: "今日购买",
    monthBuy: "本月购买",
    totalBuy: "总购买",
})
const { proxy } = getCurrentInstance() as any
const getTableData = async () => {
    try {
        const res = await proxy.$api.getTableData()
        tableData.value = res.tableData

    } catch (err) {
        console.log(err)
    }
}

const getCountData = async () => {
    try {
        const res = await proxy.$api.getCountData()
        countData.value = res
    } catch (err) {
        console.log(err)
    }
}

// echarts容器ref
const echart = ref<HTMLElement | null>(null)
const userEchart = ref<HTMLElement | null>(null)
const videoEchart = ref<HTMLElement | null>(null)
const observer = ref(null)

// 定义图表配置！你原来没定义，会直接报错
const xOptions = {
    tooltip: {
        trigger: 'axis'
    },
    legend: {},
    xAxis: {
        type: 'category',
        data: []
    },
    yAxis: {
        type: 'value'
    },
    series: []
}

const xOptionsBar = {
    tooltip: {
        trigger: 'axis'
    },
    legend: {},
    xAxis: {
        type: 'category',
        data: []
    },
    yAxis: {
        type: 'value'
    },
    series: []
}

const xOptionsPie = {
    tooltip: {
        trigger: 'axis'
    },
    legend: {},
    xAxis: {
        type: 'category',
        data: []
    },
    yAxis: {
        type: 'value'
    },
    series: []
}
const getChartData = async () => {
    try {

        const { orderData, videoData, userData } = await proxy.$api.getChartData()
        xOptions.xAxis.data = orderData.data
        xOptions.series = Object.keys(orderData.data[0]).map(val => ({
            name: val,
            data: orderData.data.map(item => item[val]),
            type: 'line'
        }))

        xOptionsBar.xAxis.data = userData.map(item => item.date)
        xOptionsBar.series = [
            {
                name: '新增用户',
                data: userData.map(item => item.new),
                type: 'bar'
            },
            {
                name: '活跃用户',
                data: userData.map(item => item.active),
                type: 'bar'
            }
        ]

        xOptionsPie.series = [
            {
                data: videoData,
                type: 'pie'
            }
        ]

        // const oneEchart = echarts.init(proxy.$ref['echart'])
        let oneEchart = null
        let twoEchart = null
        let threeEchart = null
        if (echart.value) {
            oneEchart = echarts.init(echart.value)
            oneEchart.setOption(xOptions)

        }
        if (userEchart.value) {
            twoEchart = echarts.init(userEchart.value)
            twoEchart.setOption(xOptionsBar)
        }
        if (videoEchart.value) {
            threeEchart = echarts.init(videoEchart.value)
            threeEchart.setOption(xOptionsPie)
        }

        // 监听页面变化重新渲染echart
        observer.value = new ResizeObserver((en) => {
            oneEchart?.resize()
            twoEchart?.resize()
            threeEchart?.resize()

        })

        //若果容器存在
        if (echart.value) {
            observer.value.observe(echart.value)
        }

    } catch (err) {
        console.log(err)
    }
}

onMounted(() => {
    getTableData()
    getCountData()
    getChartData()
})


</script>
<style scoped lang="less">
.home {
    height: 100%;
    display: flex;
    flex-direction: row;
    overflow: hidden;

    .el-col:nth-child(1) {
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .left-card {
        height: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
    }

    .user-card {
        flex-shrink: 0;
    }

    .user {
        display: flex;
        align-items: center;
        border-bottom: 1px solid #e4e4e4;
        margin-bottom: 20px;
        text-align: left;

        img {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            margin-right: 40px;
        }

        .user-info-admin {
            color: #333;
            font-size: 18px;
        }

        .user-info-p {
            color: #999;
            font-size: 14px;
        }

    }

    .login-info {
        p {
            text-align: left;
            line-height: 30px;
            font-size: 14px;
            color: #999;

            span {
                color: #666;
            }
        }
    }

    .user-table {
        margin-top: 20px;
        flex: 1;
        overflow: hidden;

        // 穿透修改el-card内部body高度
        :deep(.el-card\_\_body) {
            height: 100%;
            padding: 0;
        }

        // 表格填满卡片高度
        :deep(.el-table) {
            height: 100%;
        }

    }

    .right-card {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        height: 100%;
        gap: 20px;

        .num {

            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 20px;
            flex: 1;

            .el-card {
                width: 32%;
            }

            .icons {
                width: 80px;
                height: 80px;
                font-size: 30px;
                color: #fff;
                line-height: 80px;
                text-align: center;
            }

            .detail {
                margin-left: 16px;
                display: flex;
                flex-direction: column;
                justify-content: center;

                .num {
                    font-size: 30px;
                    flex: 1;
                    margin-bottom: 10px;
                }

                .txt {
                    flex: 1;
                    font-size: 15px;
                    text-align: center;
                    color: #999;
                }
            }
        }

        // 主图表自适应剩余屏幕高度
        .top-chart {
            flex: 1;
            overflow: hidden;

            :deep(.el-card\_\_body) {
                height: 100%;
                padding: 0;
            }

            // echarts容器100%填充父级
            :deep(div[ref="echart"]) {
                width: 100%;
                height: 100% !important;
            }
        }



        .graph {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            flex-shrink: 0;
            width: 100%;
            flex: 1;

            .el-card {
                width: 48%;
                height: 100%;


                :deep(.el-card\_\_body) {
                    height: 100%;
                    padding: 0;
                }
            }
        }
    }


}
</style>
