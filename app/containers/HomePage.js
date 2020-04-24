// @flow
import React, { Component } from 'react';
import MainScreen from '../components/MainScreen/MainScreen';
import { connect } from 'react-redux';
import FlowControl from '../components/SessionStartComponents/FlowControl/FlowControl';
import ValidateNewServer from '../components/SessionStartComponents/ValidateNewServer/ValidateNewServer';

type Props = {};

export default class HomePage extends Component<Props> {
	props: Props;

	render() {

		console.log("CONTEXT", this.context);


		return (
			<div style={{
				height: '100vh',
				width: '100vw'
			}}>
				<FlowControl/>
			</div>
		);
	}
}
