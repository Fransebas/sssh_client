// @flow
import React, { Component } from 'react';
import { connect } from 'react-redux';

import Man from '../../Services/Man/Components/Man';
import Files from '../../Services/SFTP/Components/Files/Files';
import XTerm from '../../Services/Terminal/Components/XTerm';
import { Container, Section, Bar } from 'react-simple-resizer';
import terminal from '../../Services/Terminal';
import TopBar from '../TopBar/TopBar';
import { CTab, Screen } from '../BuildingBlocks/Screen/Screen';
import { Theme } from '../../Themes/Themes';
import TextEditor from '../../Services/TextEditor/Components/TextEditor';
import ResizeObserver from 'react-resize-observer';
import RecentCommandsMenu from '../../Services/History/Components/RecentCommandMenu';
import CommandListMenu from '../../Services/CommandList/Components/CommandListMenu.component';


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
		var barSize = 1;
		return (
			<div style={{
				height: '100%',
				width: '100%'
			}}>
				<ResizeObserver onResize={(rect) => {
					this.setState({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>

				<TopBar> </TopBar>

				<Container style={{
					height: this.state.height - 26,
					width: '100%'
				}} afterResizing={() => this.onTerminalResize()}>

					<Section style={styleFull} defaultSize={300} disableResponsive={false}>
						<Files> </Files>
					</Section>
					<Bar size={barSize} style={barStyle}/>


					<Section>
						<Container vertical={true} style={styleFull} afterResizing={() => this.onTerminalResize()}>
							<Section>

								<XTerm>
								</XTerm>

							</Section>
							<Bar size={barSize} style={barStyle}/>

							<Section>
								<Screen style={{
									backgroundColor: Theme.plugin.backgroundColor,
									color: Theme.plugin.color
								}}>
									<CTab name={'Manual'}>
										<Man> </Man>
									</CTab>
									<CTab name={'Editor'}>
										<TextEditor>

										</TextEditor>
									</CTab>
								</Screen>
							</Section>

						</Container>
					</Section>
					<Bar size={barSize} style={barStyle}/>

					<Section defaultSize={200} disableResponsive={false}>
						<Container vertical={true} style={styleFull}>
							<Section>
								<RecentCommandsMenu> </RecentCommandsMenu>
							</Section>
							<Bar size={barSize} style={barStyle}/>
							<Section>
								<CommandListMenu> </CommandListMenu>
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
