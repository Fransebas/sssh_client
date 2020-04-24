// @flow
import React, { Component } from 'react';
import { Provider } from 'react-redux';
import { ConnectedRouter } from 'connected-react-router';
import type { Store } from '../reducers/types';
import Routes from '../Routes';
import HomePage from './HomePage';
import FlowControl from '../components/SessionStartComponents/FlowControl/FlowControl';

type Props = {
	store: Store,
	history: {}
};

export default class Root extends Component<Props> {
	render() {
		const { store, history } = this.props;
		return (
			<Provider store={store}>
				<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"/>
				{/*<ConnectedRouter history={history}>*/}
				{/*<Routes />*/}
				{/*</ConnectedRouter>*/}
				<div style={{
					height: '100vh',
					width: '100vw'
				}}>
					<FlowControl/>
				</div>
			</Provider>
		);
	}
}
