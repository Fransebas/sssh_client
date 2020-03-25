// @flow
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createHashHistory } from 'history';
import { routerMiddleware } from 'connected-react-router';
import promise from 'redux-promise-middleware';
import logger from 'redux-logger';
import createRootReducer from '../reducers';
import type { counterStateType } from '../reducers/types';
import { loadingMiddleware } from './LoadingMiddleware';
import isPromise from './LoadingMiddleware';


export const hadToDoItMiddleware = store => next => action  => {
	if (action.payload){
		var nAction = {
			...action,
			...action.payload
		};
		return next(nAction);
	}
	return next(action);
};

const history = createHashHistory();
const rootReducer = createRootReducer(history);
const router = routerMiddleware(history);
const enhancer = applyMiddleware( loadingMiddleware, promise, hadToDoItMiddleware, thunk, router, logger);


function configureStore(initialState?) {
	return createStore<*, counterStateType, *>(
		rootReducer,
		initialState,
		enhancer
	);
}

export default { configureStore, history };
