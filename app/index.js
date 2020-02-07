import React, { Fragment } from 'react';
import { render } from 'react-dom';
import { AppContainer as ReactHotAppContainer } from 'react-hot-loader';
import Root from './containers/Root';
import { configureStore, history } from './store/configureStore';
import './app.global.css';
import MainScreen from './components/MainScreen/MainScreen'
import {CustomWebSocket} from './NonReduxServices/CustomSocket/CustomWebSocket'
import { SSHMUltithreadClient } from './NonReduxServices/SSH/SSHMultithread/SSHInterface';

//const middleware = (createStore);

const store = configureStore({ action : "" });

const AppContainer = process.env.PLAIN_HMR ? Fragment : ReactHotAppContainer;

const aux = new SSHMUltithreadClient();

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
