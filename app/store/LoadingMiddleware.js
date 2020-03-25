export default function isPromise(value) {
	if (value !== null && typeof value === 'object') {
		return value && typeof value.then === 'function';
	}

	return false;
}

function processPromise(action, res, rej) {
	return new Promise((resolve, reject) => {
		action.then((value) => {
			res && res(value);
			resolve(value);
		}).catch(e => {
			rej && rej(e);
			reject(e);
		});
	});
}

export const loadingMiddleware = store => next => (action, b)  => {
	console.log("abhhb", isPromise(action.payload));
	if (isPromise(action.payload)) {
		var resolve, reject;
		if (b) {
			resolve = b.resolve;
			reject = b.reject;
		}
		var nAction = {
			...action,
			payload : processPromise(action.payload, resolve, reject)
		};
		return next(nAction);
	}
	else
		return next(action);
};
