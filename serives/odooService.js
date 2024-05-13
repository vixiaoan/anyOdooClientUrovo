export default class OdooService {
	constructor(url, db, username, password) {
		this.url = url;
		this.db = db;
		this.username = username;
		this.password = password;
		this.uid = null;
	}
	
	
	//JSON-RPC封装请求方法
	async jsonRpcRequest(url, method, params) {
		const payload = {
		  jsonrpc: "2.0",
		  method: "call",
		  params: params,
		  id: new Date().getTime() // 唯一ID，使用时间戳
		};

		return new Promise((resolve, reject) => {
		  uni.request({
			url: url,
			method: 'POST',
			data: payload,
			header: {
			  'Content-Type': 'application/json',
			},
			success: (response) => {
			  if (response && response.data && !response.data.error) {
				resolve(response.data.result);
			  } else {
				reject(new Error((response.data && response.data.error && response.data.error.data.message) || 'Unknown error'));
			  }
			},
			fail: (error) => {
			  reject(new Error(error.message || 'Network request failed'));
			}
		  });
		});
	}	
	
	async login() {
		const jsonRpcUrl = `${this.url}/web/session/authenticate`;
		const params = {
		  db: this.db,
		  login: this.username,
		  password: this.password,
		  context: {}
		};

		try {
		  const result = await this.jsonRpcRequest(jsonRpcUrl, 'POST', params);
		  this.uid = result.uid; // 设置uid
		  return result; // 成功的结果
		} catch (error) {
		  throw error;
		}
	}

	async fetchModelList(model, condition, fields, offset = 0, limit = 20) {
		const jsonRpcUrl = `${this.url}/jsonrpc`;
		const params = {
		  service: "object",
		  method: "execute_kw",
		  args: [
			this.db, this.uid, this.password,
			model, 'search_read', [condition], { 'fields': fields, 'limit': limit, 'offset': offset}
		  ]
		};
		return await this.jsonRpcRequest(jsonRpcUrl, 'POST', params);
	}
	
	//获取列表总数
	async countModelList(model, condition) {
	  const jsonRpcUrl = `${this.url}/jsonrpc`;
	  const params = {
		service: "object",
		method: "execute_kw",
		args: [
		  this.db, this.uid, this.password,
		  model, 'search_count', [condition]
		]
	  };
	  return await this.jsonRpcRequest(jsonRpcUrl, 'POST', params);
	}	
	

}