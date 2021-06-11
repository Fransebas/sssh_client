import { createStore as createStoreRedux, compose, applyMiddleware } from 'redux';
import { loadingMiddleware } from '../store/LoadingMiddleware';
import promise from 'redux-promise-middleware';
import thunk from 'redux-thunk';
import { hadToDoItMiddleware } from '../store/configureStore.middleware';

export const createStore = (reduce, initState?) => {
    const middleware = [loadingMiddleware, thunk, promise, hadToDoItMiddleware];
    const enhancers = [];
    const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
        ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({
            // Options: http://extension.remotedev.io/docs/API/Arguments.html
            actionCreators
        })
        : compose;

    // Apply Middleware & Compose Enhancers
    enhancers.push(applyMiddleware(...middleware));
    const enhancer = composeEnhancers(...enhancers);

    const store = createStoreRedux(reduce, initState, enhancer);
    return store;
};
