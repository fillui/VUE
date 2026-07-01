<template>
  <div style="padding: 20px;">
    <h1>科研项目管理</h1>

    <!-- 查询区域 -->
    <el-form :inline="true" :model="queryForm" style="margin: 10px 0 16px 0;">
      <el-form-item label="项目名称">
        <el-input v-model="queryForm.prjName" placeholder="请输入项目名称" clearable />
      </el-form-item>
      <el-form-item label="项目编号">
        <el-input v-model="queryForm.prjCode" placeholder="请输入项目编号" clearable />
      </el-form-item>
      <el-form-item label="项目状态">
        <el-input v-model="queryForm.prjStatus" placeholder="请输入项目状态" clearable />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="handleQuery">查询</el-button>
       
      </el-form-item>
    </el-form>

    <!-- 按钮区 -->
    <div style="margin: 10px 0 16px 0;">
      <el-button type="primary" @click="openAddDialog">新增</el-button>
      <el-button type="danger" :disabled="selectedIds.length === 0" @click="handleBatchDelete">
        批量删除
      </el-button>
      <el-button @click="loadData">刷新数据</el-button>

      <el-button
        style="margin-left: 10px;"
        :disabled="pageNum === 1"
        @click="prevPage"
      >
        上一页
      </el-button>

      <el-button
        style="margin-left: 10px;"
        :disabled="pageNum * pageSize >= total"
        @click="nextPage"
      >
        下一页
      </el-button>

      <span style="margin-left: 15px;">
        第 {{ pageNum }} 页 / 共 {{ totalPages }} 页，共 {{ total }} 条
      </span>
    </div>

    <!-- 表格 -->
    <el-table
      :data="tableData"
      border
      style="width: 100%"
      max-height="600"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column type="index" label="序号" width="80" :index="indexMethod" />

      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="prjName" label="项目名称" width="180" show-overflow-tooltip />
      <el-table-column prop="prjCode" label="项目编号" width="180" show-overflow-tooltip />
      <el-table-column prop="prjType" label="项目类型" width="100" />
      <el-table-column prop="prjStatus" label="项目状态" width="120" />
      <el-table-column prop="prjDesc" label="项目描述" width="220" show-overflow-tooltip />
      <el-table-column prop="startDate" label="开始时间" width="180" />
      <el-table-column prop="endDate" label="结束时间" width="180" />
      <el-table-column prop="manager" label="负责人" width="120" />
      <el-table-column prop="money" label="金额" width="120" />
      <el-table-column prop="remark" label="备注" width="180" show-overflow-tooltip />
      <el-table-column prop="createBy" label="创建人" width="120" />
      <el-table-column prop="updateBy" label="更新人" width="120" />
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column prop="updateTime" label="更新时间" width="180" />

      <el-table-column label="操作" fixed="right" width="240">
        <template #default="scope">
          <el-button size="small" @click="openDetailDialog(scope.row)">详情</el-button>
          <el-button size="small" type="primary" @click="openEditDialog(scope.row)">修改</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增 / 修改弹窗 -->
    <el-dialog v-model="editDialogVisible" :title="editDialogTitle" width="700px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-row :gutter="16">
          <el-col :span="12">
            <el-form-item label="项目名称" prop="prjName">
              <el-input v-model="formData.prjName" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目编号" prop="prjCode">
              <el-input v-model="formData.prjCode" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="项目类型">
              <el-input v-model="formData.prjType" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="项目状态" prop="prjStatus">
              <el-input v-model="formData.prjStatus" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="开始时间">
              <el-date-picker
                v-model="formData.startDate"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择开始时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结束时间">
              <el-date-picker
                v-model="formData.endDate"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="请选择结束时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="负责人">
              <el-input v-model="formData.manager" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="金额">
              <el-input v-model="formData.money" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="项目描述">
              <el-input v-model="formData.prjDesc" type="textarea" :rows="3" />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注">
              <el-input v-model="formData.remark" type="textarea" :rows="2" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <el-button @click="editDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>

    <!-- 详情弹窗 -->
    <el-dialog v-model="detailDialogVisible" title="项目详情" width="700px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="ID">{{ detailData.id }}</el-descriptions-item>
        <el-descriptions-item label="项目名称">{{ detailData.prjName }}</el-descriptions-item>
        <el-descriptions-item label="项目编号">{{ detailData.prjCode }}</el-descriptions-item>
        <el-descriptions-item label="项目类型">{{ detailData.prjType }}</el-descriptions-item>
        <el-descriptions-item label="项目状态">{{ detailData.prjStatus }}</el-descriptions-item>
        <el-descriptions-item label="负责人">{{ detailData.manager }}</el-descriptions-item>
        <el-descriptions-item label="金额">{{ detailData.money }}</el-descriptions-item>
        <el-descriptions-item label="开始时间">{{ detailData.startDate }}</el-descriptions-item>
        <el-descriptions-item label="结束时间">{{ detailData.endDate }}</el-descriptions-item>
        <el-descriptions-item label="创建人">{{ detailData.createBy }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ detailData.updateTime }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ detailData.createTime }}</el-descriptions-item>
        <el-descriptions-item label="项目描述" :span="2">{{ detailData.prjDesc }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ detailData.remark }}</el-descriptions-item>
      </el-descriptions>

      <template #footer>
        <el-button type="primary" @click="detailDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus';
import {
  listProjectInfo,
  getProjectInfo,
  addProjectInfo,
  updateProjectInfo,
  delProjectInfo,
} from '/@/api/projects/projectInfo';

const tableData = ref<any[]>([]);
const selectedIds = ref<number[]>([]);
const pageNum = ref(1);
const pageSize = ref(8);
const total = ref(0);

const totalPages = computed(() => {
  return total.value > 0 ? Math.ceil(total.value / pageSize.value) : 1;
});

const queryForm = reactive({
  prjName: '',
  prjCode: '',
  prjStatus: '',
});

const formRef = ref<FormInstance>();
const editDialogVisible = ref(false);
const detailDialogVisible = ref(false);
const isEdit = ref(false);
const editDialogTitle = computed(() => (isEdit.value ? '修改项目' : '新增项目'));

const formData = reactive<any>({
  id: null,
  prjName: '',
  prjCode: '',
  prjType: '',
  prjStatus: '',
  prjDesc: '',
  startDate: '',
  endDate: '',
  manager: '',
  money: '',
  remark: '',
});

const detailData = reactive<any>({
  id: '',
  prjName: '',
  prjCode: '',
  prjType: '',
  prjStatus: '',
  prjDesc: '',
  startDate: '',
  endDate: '',
  manager: '',
  money: '',
  remark: '',
  createBy: '',
  updateBy: '',
  createTime: '',
  updateTime: '',
});

const rules = {
  prjName: [{ required: true, message: '请输入项目名称', trigger: 'blur' }],
  prjCode: [{ required: true, message: '请输入项目编号', trigger: 'blur' }],
  prjStatus: [{ required: true, message: '请输入项目状态', trigger: 'blur' }],
};

const resetFormData = () => {
  formData.id = null;
  formData.prjName = '';
  formData.prjCode = '';
  formData.prjType = '';
  formData.prjStatus = '';
  formData.prjDesc = '';
  formData.startDate = '';
  formData.endDate = '';
  formData.manager = '';
  formData.money = '';
  formData.remark = '';
};

const loadData = async () => {
  try {
    const res = await listProjectInfo({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      prjName: queryForm.prjName,
      prjCode: queryForm.prjCode,
      prjStatus: queryForm.prjStatus,
    });

    const backendRes = res?.code !== undefined ? res : res?.data;

    // 兼容你当前后端 data / rows 两种格式
    tableData.value = backendRes?.rows || backendRes?.data || [];
    total.value = Number(backendRes?.total || 0);
  } catch (err) {
    console.error(err);
    ElMessage.error('请求失败');
  }
};

const indexMethod = (index: number) => {
  return (pageNum.value - 1) * pageSize.value + index + 1;
};

const handleSelectionChange = (selection: any[]) => {
  selectedIds.value = selection.map((item) => item.id);
};

const handleQuery = () => {
  pageNum.value = 1;
  loadData();
};

const handleResetQuery = () => {
  queryForm.prjName = '';
  queryForm.prjCode = '';
  queryForm.prjStatus = '';
  pageNum.value = 1;
  loadData();
};

const prevPage = () => {
  if (pageNum.value > 1) {
    pageNum.value--;
    loadData();
  }
};

const nextPage = () => {
  if (pageNum.value * pageSize.value < total.value) {
    pageNum.value++;
    loadData();
  }
};

const openAddDialog = () => {
  resetFormData();
  isEdit.value = false;
  editDialogVisible.value = true;
};

const openEditDialog = async (row: any) => {
  try {
    resetFormData();
    isEdit.value = true;

    const res = await getProjectInfo(row.id);
    const detail = res?.data || res;

    formData.id = detail.id;
    formData.prjName = detail.prjName;
    formData.prjCode = detail.prjCode;
    formData.prjType = detail.prjType;
    formData.prjStatus = detail.prjStatus;
    formData.prjDesc = detail.prjDesc;
    formData.startDate = detail.startDate;
    formData.endDate = detail.endDate;
    formData.manager = detail.manager;
    formData.money = detail.money;
    formData.remark = detail.remark;

    editDialogVisible.value = true;
  } catch (err) {
    console.error(err);
    ElMessage.error('获取详情失败');
  }
};

const openDetailDialog = async (row: any) => {
  try {
    const res = await getProjectInfo(row.id);
    const detail = res?.data || res;

    Object.assign(detailData, detail);
    detailDialogVisible.value = true;
  } catch (err) {
    console.error(err);
    ElMessage.error('获取详情失败');
  }
};

const submitForm = async () => {
  if (!formRef.value) return;

  await formRef.value.validate(async (valid) => {
    if (!valid) return;

    try {
      if (isEdit.value) {
        await updateProjectInfo({ ...formData });
        ElMessage.success('修改成功');
      } else {
        await addProjectInfo({ ...formData });
        ElMessage.success('新增成功');
      }

      editDialogVisible.value = false;
      loadData();
    } catch (err) {
      console.error(err);
      ElMessage.error(isEdit.value ? '修改失败' : '新增失败');
    }
  });
};

const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm(`确定删除项目【${row.prjName}】吗？`, '提示', {
      type: 'warning',
    });

    await delProjectInfo([row.id]);
    ElMessage.success('删除成功');

    if (tableData.value.length === 1 && pageNum.value > 1) {
      pageNum.value--;
    }

    loadData();
  } catch (err) {
    console.error(err);
  }
};

const handleBatchDelete = async () => {
  try {
    await ElMessageBox.confirm(`确定删除选中的 ${selectedIds.value.length} 条数据吗？`, '提示', {
      type: 'warning',
    });

    await delProjectInfo(selectedIds.value);
    ElMessage.success('批量删除成功');

    selectedIds.value = [];
    loadData();
  } catch (err) {
    console.error(err);
  }
};

onMounted(() => {
  loadData();
});
</script>