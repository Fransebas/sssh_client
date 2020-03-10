/**
 * This class implements and abstraction for the worker to answer a client with a
 * minimum change it it's implementation from a conventional class with methods
 * */
export class VirtualWorkerServer {

	obj;

	constructor(obj) {
		this.obj = obj;
		//parentPort.on('message', (e) => this.onMessage(e));
		addEventListener('message', (e) => this.onMessage(e));
	}


	onMessage(event) {
		var rpcCall: RPCall = event.data;
		var property = rpcCall.name;
		//console.log("server received",rpcCall);

		var res = {
			id: rpcCall.id,
			name: rpcCall.name,
			type: rpcCall.type
		};

		if (!(rpcCall.name in this.obj)) {
			postMessage({
				...res,
				res: 'Function ' + rpcCall.name + ' doesn\'t exist',
				name: 'error'
			});
			return;
		}

		if (typeof this.obj[property] !== 'function') {
			postMessage({
				...res,
				res: rpcCall.name + ' is not a function',
				name: 'error'
			});
			return;
		}

		if (rpcCall.type === 'rpc') {
			Promise.resolve(this.obj[property](...rpcCall.args)).then((r) =>
				postMessage({
					...res,
					res: r,
					closed: true
				})
			).catch(e =>
				postMessage({
					...res,
					res: e + '',
					name: 'error'
				})
			);
		} else if (rpcCall.type === 'channel') {
			var callback = (v: any) => {
				// console.log("channel received", {
				// 	...res,
				// 	res : v,
				// 	closed : false,
				// });
				postMessage({
					...res,
					res: v,
					closed: false
				});
			};
			var callbackError = (v: any) => {
				postMessage({
					...res,
					res: v,
					closed: false
				});
			};
			var callbackObj = {
				callback,
				callbackError
			};
			this.obj[property](callbackObj, ...rpcCall.args);
		} else {
			postMessage({
				...res,
				res: 'Type ' + rpcCall.type + ' doesn\'t exist',
				name: 'error',
				closed: false
			});
		}
	}


}
