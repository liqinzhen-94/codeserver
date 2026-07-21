<template>
    <div class="user-page">
        <!-- 顶部操作栏 -->
        <div class="page-header">
            <el-button type="primary" @click="handleAdd">+新增</el-button>
            <el-form :inline="true" :model="formInline" class="search-wrap">
                <el-form-item label="关键词">
                    <el-input v-model="formInline.keyword" placeholder="请输入"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSearch">搜索</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 表格：循环渲染列 -->
        <div class="table">
            <el-table :data="tableData" border style="width: 100%; margin-top: 16px;">
                <el-table-column v-for="column in tableColumns" :key="column.prop" :label="column.label"
                    :prop="column.prop" :width="column.width">
                    <!-- 自定义操作列插槽 -->
                    <template #default="scope" v-if="column.render">
                        <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
                        <el-button type="danger" size="small" style="margin-left: 8px;"
                            @click="handleDelete(scope.row)">删除</el-button>
                    </template>
                </el-table-column>

            </el-table>

            <!-- 分页 -->
            <el-pagination size="small" background layout="prev, pager, next" :total="config.total"
                @current-change="handleCurrentChange" class="pager" />
        </div>
        <!-- 新增用户弹窗 -->
        <add-user-dialog ref="addUserDialog" @refresh="getUserData"></add-user-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, getCurrentInstance, onMounted } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import AddUserDialog from '@/components/AddUserDialog.vue'

// 使用新增弹窗组件
const addUserDialog = ref<InstanceType<typeof AddUserDialog>>()


// 获取当前实例
const { proxy } = getCurrentInstance() as any
let tableData = ref<any[]>([])
// 搜索表单
const formInline = reactive({
    keyword: ''
})

const config = reactive({
    name: '',
    page: 1,
    total: 0
})

// ====================== 表格列配置（统一封装，可扩展） ======================
interface TableColumnItem {
    label: string
    prop: string
    width?: string | number
    render?: boolean // true 代表自定义插槽列（操作列）
}
const tableColumns = ref<TableColumnItem[]>([
    { label: '姓名', prop: 'name', width: 120 },
    { label: '年龄', prop: 'age', width: 80 },
    { label: '性别', prop: 'sex', width: 80 },
    { label: '出生日期', prop: 'birth', width: 180 },
    { label: '地址', prop: 'addr' },
    { label: '操作', prop: 'operate', width: 160, render: true }
])

const getUserData = async () => {
    const data = await proxy.$api.getUserData({ ...config })
    console.log('获取用户数据：', data)
    tableData.value = data.list.map((item: { sex: number }) => ({ ...item, sex: item.sex === '1' ? '男' : '女' })) // 模拟操作列数据
    config.total = data.count // 模拟总条数
}

// 模拟获取数据的方法
onMounted(() => {
    getUserData()
})

const handleCurrentChange = (page: number) => {
    config.page = page
    getUserData() // 模拟获取数据方法
}

// 搜索方法
const handleSearch = () => {
    console.log('搜索用户名：', formInline.keyword)
    config.name = formInline.keyword
    getUserData() // 模拟获取数据方法
}

// 新增用户按钮点击事件
const handleAdd = () => {
    // 传递action参数到弹窗组件

    addUserDialog.value.show({ actionType: 'add' }) // 显示新增用户弹窗



}

// 编辑用户按钮点击事件
const handleEdit = (row: any) => {
    addUserDialog.value.show({ actionType: 'edit', row }) // 显示编辑用户弹窗

}

// 删除用户按钮点击事件
const handleDelete = (row: any) => {
    ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(async () => {
        await proxy.$api.deleteUser({ id: row.id }) // 模拟删除数据方法
        ElMessage({
            type: 'success',
            message: '删除成功!'
        })
        getUserData() // 模拟获取数据方法
    }).catch(() => {
        console.log('用户未删除')
    })
}

</script>


<style scoped lang="less">
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.search-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
}

.search-label {
    color: #666;
}

.search-input {
    width: 220px;
}


.table {
    position: relative;
    height: calc(100% - 60px);

    .pager {
        position: absolute;
        right: 10px;
        bottom: 10px;
    }

    .el-table {
        width: 100%;
        height: 600px;
    }
}

.select-clearn {
    display: flex;
}
</style>
