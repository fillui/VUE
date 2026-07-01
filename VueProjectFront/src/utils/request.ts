import axios from 'axios';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Session } from '/@/utils/storage';

const service = axios.create({
	baseURL: import.meta.env.VITE_API_URL as any,
	timeout: 50000,
	headers: { 'Content-Type': 'application/json' },
});

service.interceptors.request.use(
	(config) => {
		if (Session.get('token')) {
			config.headers.common['AUTH-TOKEN'] = `${Session.get('token')}`;
		}
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

service.interceptors.response.use(
	(response) => {
		const res = response.data;

		// 这里默认后端返回格式类似：{ code: 200, msg: '', rows: [], total: 0 }
		if (res.code !== undefined && res.code !== 200) {
			if (res.code === 401 || res.code === 4001) {
				Session.clear();
				window.location.href = '/';
				ElMessageBox.alert('你已被登出，请重新登录', '提示', {})
					.then(() => {})
					.catch(() => {});
			} else if (res.code === 403) {
				ElMessage.error(res.msg || '无权限访问');
			} else if (res.code === 400) {
				ElMessage.error(res.msg || '请求错误');
			} else {
				ElMessage.error(res.msg || '请求失败');
			}

			// 关键修正：不要 reject 拦截器对象
			return Promise.reject(res);
		}

		return res;
	},
	(error) => {
		if (error.message.indexOf('timeout') !== -1) {
			ElMessage.error('网络超时');
		} else if (error.message === 'Network Error') {
			ElMessage.error('网络连接错误');
		} else {
			if (error.response && error.response.data) {
				ElMessage.error(error.response.statusText || '请求失败');
			} else {
				ElMessage.error('接口路径找不到');
			}
		}
		return Promise.reject(error);
	}
);

export default service;