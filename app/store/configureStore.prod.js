// @flow
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import { createHashHistory } from 'history';
import { routerMiddleware } from 'connected-react-router';
import promise from 'redux-promise-middleware';
import logger from 'redux-logger';
import createRootReducer from '../reducers';
import type { counterStateType } from '../reducers/types';

const history = createHashHistory();
const rootReducer = createRootReducer(history);
const router = routerMiddleware(history);
const enhancer = applyMiddleware(promise, thunk, router, logger);



function configureStore(initialState?) {
  return createStore<*, counterStateType, *>(
    rootReducer,
    initialState,
    enhancer
  );
}

export default { configureStore, history };
