import request from '/@/utils/request';

// 查询岗位列表
export function listResearch(query:any) {
	return request({
		url: '/ProjectInfo/list',
		method: 'get',
		params: query
	})
}

// 查询岗位详细
export function getFalldownDevice(Id:number) {
	return request({
		url: '/ProjectInfo/detail?Id=' + Id,
		method: 'get'
	})
}

// 新增岗位
export function addFalldownDevice(data:any) {
	return request({
		url: '/ProjectInfo/add',
		method: 'post',
		data: data
	})
}

// 修改岗位
export function updateFalldownDevice(data:any) {
	return request({
		url: '/ProjectInfo/update',
		method: 'post',
		data: data
	})
}

// 删除岗位
export function delFalldownDevice(Id: string) {
	return request({
		url: '/ProjectInfo/delete',
		method: 'post',
		data: Id
	})
}