import request from '/@/utils/request';

// 查询项目列表
export function listProjectInfo(query: any) {
	return request({
		url: '/ProjectInfo/list',
		method: 'get',
		params: query,
	});
}

// 查询项目详情
export function getProjectInfo(id: number) {
	return request({
		url: '/ProjectInfo/detail?Id=' + id,
		method: 'get',
	});
}

// 新增项目
export function addProjectInfo(data: any) {
	return request({
		url: '/ProjectInfo/add',
		method: 'post',
		data,
	});
}

// 修改项目
export function updateProjectInfo(data: any) {
	return request({
		url: '/ProjectInfo/update',
		method: 'post',
		data,
	});
}

// 删除项目
export function delProjectInfo(ids: number[]) {
	return request({
		url: '/ProjectInfo/delete',
		method: 'post',
		data: ids,
	});
}