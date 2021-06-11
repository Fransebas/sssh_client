import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import { Theme } from '../../../Themes/Themes';
import terminal from '../../Terminal/index';
import { Command } from '../../../components/ComonComponents/Command';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Input } from '../../../components/BuildingBlocks/GUI/Input';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { Text } from '../../../components/BuildingBlocks/GUI/Text';
import { ClickableDiv } from '../../../components/BuildingBlocks/GUI/ClickableDiv';
import { recentCommandsActions } from '../recent-commands.actions';
import './RecentCommands.css';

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
}

function isNullOrEmpty(s: string) {
	return s === '' || s === null || s === undefined;
}


export function LocalCommand({
	                             onClick, onRunClick = () => {
	}, onDeleteClick = () => console.log('onRunClick'), command
                             }) {
	return (
		<ClickableDiv onClick={onClick}>

			<HorizontalLayout>
				<HorizontalLayout flex={1}>
					<Text> {command.command} </Text>
				</HorizontalLayout>

				<HorizontalLayout flex={0}>
					<CIconButton type={'delete'} onClick={() => onDeleteClick(command.id)}/>
					<CIconButton type={'run'} onClick={() => onRunClick(command.command)}/>
				</HorizontalLayout>
			</HorizontalLayout>

		</ClickableDiv>
	);
}

class LocalRecentCommands extends Component<RecentCommandsProps, RecentCommandsState> {

	constructor(props) {
		super(props);
		this.state = {
			searching: false,
			query: ''
		};
	}

	componentWillMount() {
		const { dispatch } = this.props;

		dispatch(recentCommandsActions.dispatchActions().getLocalCommand());
	}

	OnCommandClick(command) {
		console.log('supose to fire action', command);
		const { dispatch } = this.props;
		dispatch(terminal.dispatchActions().write(command));
	}

	OnDelete(id) {
		const { dispatch } = this.props;
		dispatch(recentCommandsActions.dispatchActions().deleteLocalCommand(id));
	}


	render() {
		const { localCommands, onBack } = this.props;
		const { searching, query } = this.state;


		var DOMCommands = [];
		var i = 0;

		var filteredCommands = localCommands;

		// TODO: make this more efficiently
		if (!isNullOrEmpty(query))
			filteredCommands = filteredCommands.filter(command => command.Cmnd.includes(query));

		filteredCommands.forEach(command => {
			DOMCommands.push(
				<LocalCommand
					key={command.command + i}
					command={command}
					onRunClick={(cmnd) => this.OnCommandClick(cmnd)}
					onDeleteClick={(id) => this.OnDelete(id)}>
				</LocalCommand>);
			i++;
		});

		var searchInput = (
			<Input style={{
				width: '100%'
			}} flex={1} type={'text'} value={query} name={'query'} onChange={(v) => this.setState(v)}/>
		);

		// if searching show input if not, show subtitle
		var header = searching ? searchInput : <Subtitle> Local History </Subtitle>;


		return (
			<VerticalLayout>
				<HorizontalLayout>
					<CIconButton flex={0} type={'back'} onClick={onBack}/>
					{header}
					<CIconButton flex={0} type={'search'} onClick={() => this.setState({ searching: !searching })}/>
				</HorizontalLayout>

				<div style={parentDiv}>
					{DOMCommands}
				</div>
			</VerticalLayout>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.recentCommands
	};
}

export default connect(mapStateToProps)(LocalRecentCommands);
