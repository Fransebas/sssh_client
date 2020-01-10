// @flow
import React, { Component } from 'react';
import { connect } from 'react-redux';

import Login from '../ServerCreator/ServerCreator';
import RecentCommands from '../RrecentCommands/RecentCommands.coponent';
import Man from '../Man/Man';

import Files from '../Files/Files';
import XTerm from '../XTerm/XTerm';
import { Container, Section, Bar } from 'react-simple-resizer';
import terminal from '../../Services/Terminal';
import TopBar from '../TopBar/TopBar';
import AdminMenu from '../AdminMenu/AdminMenu';

import CommandList from '../CommandList/CommandList';
import SessionSelect from '../SessionSelect/SessionSelect';
import { CTab, Screen } from '../BuildingBlocks/Screen/Screen';
import { Theme } from '../../Themes/Themes';
import TextEditor from '../TextEditor/TextEditor';


type Props = {
	increment: () => void,
	incrementIfOdd: () => void,
	incrementAsync: () => void,
	decrement: () => void,
	counter: number
};

const styleFull = {
	height: '100%',
	width: '100%',
	backgroundColor: Theme.plugin.backgroundColor
};

const barStyle = {
	background: '#000000',
	cursor: 'col-resize'
};

class MainScreen extends Component<Props> {
	props: Props;

	onTerminalResize() {
		const { dispatch } = this.props;
		dispatch(terminal.actions.resize());
	}

	render() {
		const { isConnected, session } = this.props;

		if (!isConnected) {
			return (
				<AdminMenu>

				</AdminMenu>
			);
		}

		if (!session) {
			return (
				<SessionSelect/>
			);
		}


		return (
			<div style={{
				height: '100%',
				width: '100%'
			}}>
				<TopBar> </TopBar>
				<Container style={{
					height: '95%',
					width: '100%'
				}} afterResizing={() => this.onTerminalResize()}>

					<Section style={styleFull}>
						<Files> </Files>
					</Section>
					<Bar size={3} style={barStyle}/>


					<Section>
						<Container vertical={true} style={styleFull} afterResizing={() => this.onTerminalResize()}>
							<Section>
								<Screen style={{
									backgroundColor: Theme.plugin.backgroundColor,
									color: Theme.plugin.color
								}}>
									<CTab name={'terminal'}>
										<div id="panchito">
											<XTerm>
											</XTerm>
										</div>
									</CTab>
									<CTab name={'Editor'}>
										<TextEditor>

										</TextEditor>
									</CTab>
								</Screen>
							</Section>
							<Bar size={3} style={barStyle}/>

							<Section>
								<Man> </Man>
							</Section>

						</Container>
					</Section>
					<Bar size={3} style={barStyle}/>

					<Section>
						<Container vertical={true} style={styleFull}>
							<Section>
								<RecentCommands> </RecentCommands>
							</Section>
							<Bar size={3} style={barStyle}/>
							<Section>
								<CommandList> </CommandList>
							</Section>
						</Container>
					</Section>

				</Container>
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
