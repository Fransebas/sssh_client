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
import Drawer from '@material-ui/core/Drawer/Drawer';
import PluginBar from '../Plugin/PluginBar';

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
			height: 600,
			showPlugin : false
		};

	}

	onTerminalResize() {
		const { dispatch } = this.props;
		dispatch(terminal.dispatchActions().resize());
	}

	render() {
		const { height, showPlugin } = this.state;

		return (
			<div style={{
				height: '100%',
				width: '100%'
			}}>
				<ResizeObserver onResize={(rect) => {
					this.setState({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>

				<Drawer
					//className={classes.drawer}
					variant="persistent"
					anchor="right"
					open={showPlugin}
					// classes={{
					// 	paper: classes.drawerPaper,
					// }}
				>
					<PluginBar onHideClick={() => this.setState({ showPlugin : false })} />
				</Drawer>

				<div style={{
					height: 25
				}}>
					<TopBar showPluginMenu={() => {
						this.setState({ showPlugin : true })}
					}/>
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
				/>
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
