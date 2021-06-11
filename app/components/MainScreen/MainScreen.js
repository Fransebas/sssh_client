// @flow
//require('module').globalPaths.push("/Users/fransebas/Documents/aux");
import React, { Component } from 'react';
import { connect, Provider } from 'react-redux';

import { Container, Section, Bar } from 'react-simple-resizer';
import terminal from '../../Services/Terminal';
import TopBar from '../TopBar/TopBar';
import { Theme } from '../../Themes/Themes';
import ResizeObserver from 'react-resize-observer';
import FlexLayout from 'flexlayout-react';
import Drawer from '@material-ui/core/Drawer/Drawer';
import PluginBar from '../Plugin/PluginBar';
import { DockerAdapter } from '../DockerLayout/DockerAdapter';
import { FlexLayoutAdapter } from '../FlexLayout/FlexLayout';

import {flexLayoutSingleton} from '../../NonReduxServices/FlexLayout/FlexLayoutSingleton';
import { store } from '../SessionStartComponents/FlowControl/FlowControl';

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
			showPlugin: false
		};

	}

	onTerminalResize() {}

	render() {
        const { store } = this.props;
		const { height, showPlugin } = this.state;

		var components = flexLayoutSingleton.getComponents();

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
                    <Provider store={store}>
					    <PluginBar onHideClick={() => this.setState({ showPlugin: false })}/>
                    </Provider>
				</Drawer>

				<div style={{
					height: 25,
				}}>
                    <Provider store={store}>
                        <TopBar showPluginMenu={() => {
                            this.setState({ showPlugin: true });
                        }
                        }/>
                    </Provider>
				</div>



				<div style={{
					height: height - 26,
					width:"100%",
					top:"26px",
					position:"absolute"
				}}>
					<DockerAdapter adapter={FlexLayoutAdapter}
					               DockerComponent={FlexLayout.Layout}
					               config={flexLayoutSingleton.getConfig()}
					               getComponent={(name) => flexLayoutSingleton.getComponent(name)}
					               shouldAdaptConfig={flexLayoutSingleton.shouldAdapt()}
					               onConfigChange={(config) => flexLayoutSingleton.storeConfig(config)}
					/>
				</div>
			</div>
		);

	}
}

function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default MainScreen;
