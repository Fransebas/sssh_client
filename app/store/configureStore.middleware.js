export const hadToDoItMiddleware = store => next => action => {
	if (action.payload) {
		var nAction = {
			...action,
			...action.payload
		};
		return next(nAction);
	}
	return next(action);
};
