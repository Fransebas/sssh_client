// @flow
import { applyMiddleware, createStore } from 'redux';
import thunk from 'redux-thunk';
import { createHashHistory } from 'history';
import { routerMiddleware } from 'connected-react-router';
import promise from 'redux-promise-middleware';
import createRootReducer from '../reducers';
import type { counterStateType } from '../reducers/types';
import { loadingMiddleware } from './LoadingMiddleware';
import { hadToDoItMiddleware } from './configureStore.middleware';
import { createLogger } from 'redux-logger';

const history = createHashHistory();
const rootReducer = createRootReducer(history);
const router = routerMiddleware(history);
const enhancer = applyMiddleware( loadingMiddleware, promise, hadToDoItMiddleware, thunk, router, createLogger());
//const enhancer = applyMiddleware( loadingMiddleware, promise, hadToDoItMiddleware, thunk, router);


function configureStore(initialState?) {
	return createStore<*, counterStateType, *>(
		rootReducer,
		initialState,
		enhancer
	);
}

export default { configureStore, history };
