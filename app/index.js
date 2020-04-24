import React, { Fragment } from 'react';
import { render } from 'react-dom';
import { AppContainer as ReactHotAppContainer } from 'react-hot-loader';
import Root from './containers/Root';
import { configureStore, history } from './store/configureStore';
import './app.global.css';
import { pluginLoaderSingleton } from './NonReduxServices/Plugins/Plugins';

//const middleware = (createStore);

export const store = configureStore({});

const AppContainer = process.env.PLAIN_HMR ? Fragment : ReactHotAppContainer;

//var worker = new Worker('./workerTest.js', { type: 'module' }); // , { type: 'module', target: 'node', }
//worker.onmessage = (e) => { console.log("e", e.data)  };

pluginLoaderSingleton.loadPlugins();

render(
  <AppContainer>
    <Root store={store} history={history} />
  </AppContainer>,
  document.getElementById('root')
);

if (module.hot) {
  module.hot.accept('./containers/Root', () => {
    // eslint-disable-next-line global-require
    const NextRoot = require('./containers/Root').default;
    render(
      <AppContainer>
        <NextRoot store={store} history={history} />
      </AppContainer>,
      document.getElementById('root')
    );
  });
}
