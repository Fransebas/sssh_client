import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import { Theme } from '../../../Themes/Themes';
import terminal from '../../Terminal/index';
import { Command } from '../../../components/ComonComponents/Command';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Input } from '../../../components/BuildingBlocks/GUI/Input';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { FastList } from '../../../components/BuildingBlocks/AbstractionLayer/List';
import { IOChannelWrapper } from '../../../NonReduxServices/SSH/SSSHClient';
import Measure from 'react-measure';
import { recentCommandsActions } from '../recent-commands.actions';
import './RecentCommands.css';
import { sshClient } from '../../utils';

const parentDiv = {
	width: '100%',
	height: '100%',
	overflowX: 'scroll',
	overflowY: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor
};

interface RecentCommandsProps {
	onBack: () => void;
	commands: Command[];
}

interface RecentCommandsState {
	searching: boolean;
	query: string;
	width: number;
	height: number;
}

function isNullOrEmpty(s: string) {
	return s === '' || s === null || s === undefined;
}

class RecentCommands extends Component<RecentCommandsProps, RecentCommandsState> {

	constructor(props) {
		super(props);
		this.state = {
			searching: false,
			query: '',
			width: 100,
			height: 100
		};
	}

	onChannelOpen(channel: WebSocket) {
		const { dispatch } = this.props;
        channel.on('message', (rawCmd) => {
            dispatch(recentCommandsActions.processCommands(rawCmd));
        });
	}

	componentDidMount() {
		const { dispatch } = this.props;
        let channel = sshClient.openChannel(sshClient.id,"History/history");
        this.onChannelOpen(channel);
		//dispatch(recentCommandsActions.gettingCommands((channel) => this.onChannelOpen(channel)));

	}

	OnCommandClick(command) {
		const { dispatch } = this.props;
		dispatch(terminal.dispatchActions().write(command));
	}

	OnCommandSave(command: string) {
		const { dispatch } = this.props;
		dispatch(recentCommandsActions.saveLocalCommand(command));
	}


	render() {
		const { commands, onBack } = this.props;
		const { searching, query, width, height } = this.state;


		var DOMCommands = [];
		var i = 0;

		var filteredCommands = commands;

		// TODO: make this more efficiently
		if (!isNullOrEmpty(query))
			filteredCommands = filteredCommands.filter(command => command.Cmnd.includes(query));

		filteredCommands.forEach(command => {
			DOMCommands.push(
				<Command
					showInfo={false}
					key={command.Cmnd + i}
					command={command.Cmnd}
					onSaveClick={(cmnd) => this.OnCommandSave(cmnd)}
					onRunClick={(cmnd) => this.OnCommandClick(cmnd)}>
				</Command>);
			i++;
		});

		var searchInput = (
			<Input style={{
				width: '100%'
			}} flex={1} type={'text'} value={query} name={'query'} onChange={(v) => this.setState(v)}/>
		);

		// if searching show input if not, show subtitle
		var header = searching ? searchInput : <Subtitle> History </Subtitle>;


		return (
			<Measure
				bounds
				onResize={contentRect => {
					this.setState({
						width : contentRect.bounds.width,
						height : contentRect.bounds.height,
					});
				}}
			>
				{({ measureRef }) => (
					<div id={'tamales'} style={{
						width: '100%',
						height: '100%',
						position: 'relative'
					}} ref={measureRef}>

						<HorizontalLayout style={{
							height: 35
						}}>
							<CIconButton flex={0} type={'back'} onClick={onBack}/>
							{header}
							<CIconButton flex={0} type={'search'} onClick={() => this.setState({ searching: !searching })}/>
						</HorizontalLayout>

						<div style={{
							height: height - 35,
							width: '100%',
						}}>
							<FastList elementSize={25} elements={DOMCommands} reverse={true}> </FastList>
						</div>

						{/*<div style={parentDiv}>*/}
						{/*{DOMCommands}*/}
						{/*</div>*/}
					</div>
				)}

			</Measure>
		);
	}
}

function mapStateToProps(state) {
    console.log("***************", state);
	return {
		...state
	};
}

export default connect(mapStateToProps)(RecentCommands);
