import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import recentCommands from '../index';
import { Theme } from '../../../Themes/Themes';
import terminal from '../../Terminal/index';

import { Command } from '../../../components/ComonComponents/Command';

import './RecentCommands.css';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Input } from '../../../components/BuildingBlocks/GUI/Input';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { FastList } from '../../../components/BuildingBlocks/AbstractionLayer/List';
import ResizeObserver from 'react-resize-observer';
import { IOChannelWrapper } from '../../../NonReduxServices/SSH/SSSHClient';

import ResizeSensor from 'css-element-queries/src/ResizeSensor';

import Measure from 'react-measure';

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

	onChannelOpen(channel: IOChannelWrapper) {
		const { dispatch } = this.props;
		channel.onInput((rawCmd) => {
			dispatch(recentCommands.dispatchActions().processCommands(rawCmd));
		});
	}

	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(recentCommands.dispatchActions().gettingCommands((channel) => this.onChannelOpen(channel)));

	}

	OnCommandClick(command) {
		const { dispatch } = this.props;
		dispatch(terminal.dispatchActions().write(command));
	}

	OnCommandSave(command: string) {
		const { dispatch } = this.props;
		dispatch(recentCommands.dispatchActions().saveLocalCommand(command));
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
	return {
		...state.recentCommands
	};
}

export default connect(mapStateToProps)(RecentCommands);
