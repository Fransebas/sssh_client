// @flow
//require('module').globalPaths.push("/Users/fransebas/Documents/aux");
import React, { Component } from 'react';
import { connect } from 'react-redux';

import { Container, Section, Bar } from 'react-simple-resizer';
import terminal from '../../Services/Terminal';
import TopBar from '../TopBar/TopBar';
import { Theme } from '../../Themes/Themes';
import ResizeObserver from 'react-resize-observer';
import GoldenLayoutWrapper from '../GoldenLayoutWrapper/GoldenLayoutWrapper';
import { store } from '../../index';
import { GoldenLayoutComponent } from '../GoldenLayoutWrapper/GoldenLayoutComponent';
import { goldenLayoutSingleton } from '../../NonReduxServices/GoldenLayout/GoldenLayoutSingleton';

const styleFull = {
	height: '100%',
	width: '100%',
	backgroundColor: Theme.plugin.backgroundColor
};

const barStyle = {
	background: Theme.detailsColor,
	cursor: 'col-resize'
};




class MainScreen extends Component {

	reference;

	constructor(props) {
		super(props);
		this.state = {
			width: 600,
			height: 600
		};

	}

	onTerminalResize() {
		const { dispatch } = this.props;
		dispatch(terminal.dispatchActions().resize());
	}

	render() {
		const { height } = this.state;
		var barSize = 1;
		return (
			<div style={{
				height: '100%',
				width: '100%'
			}}>
				<ResizeObserver onResize={(rect) => {
					this.setState({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>

				<div style={{
					height: 25
				}}>
					<TopBar> </TopBar>
				</div>

				<GoldenLayoutWrapper context/>
				<GoldenLayoutComponent
					htmlAttrs={{ style: { height: height - 25, width: "100%" } }}
					config={goldenLayoutSingleton.getConfig()}
					registerComponents={layout => {
						var components = goldenLayoutSingleton.getComponents();
						for (var name in components){
							var component = components[name];
							layout.registerComponent(name, component);
						}
					}}
				> </GoldenLayoutComponent>
			</div>
		);

	}
}

function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(MainScreen);
