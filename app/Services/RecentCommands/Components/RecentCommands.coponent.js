import React, { Component,useState  } from 'react';
import { connect } from 'react-redux';
import { recentCommands } from '../index';
import { Theme } from '../../../Themes/Themes';
import terminal from '../../Terminal/index';

import { Command } from '../../../components/ComonComponents/Command';

import './RecentCommands.css';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Input } from '../../../components/BuildingBlocks/GUI/Input';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';

const parentDiv = {
	width: '100%',
	height: '100%',
	overflowX: 'scroll',
	overflowY: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor
};

interface RecentCommandsProps {
	onBack : () => void;
	commands : Command[];
}

interface RecentCommandsState {
	searching : boolean;
	query : string;
}

function isNullOrEmpty(s : string){
	return s === "" || s === null || s === undefined;
}

class RecentCommands extends Component<RecentCommandsProps, RecentCommandsState> {

	constructor(props) {
		super(props);
		this.state = {
			searching : false,
			query : ""
		}
	}


	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(recentCommands.actions.gettingCommands());
	}

	OnCommandClick(command) {
		const { dispatch } = this.props;
		dispatch(terminal.actions.write(command));
	}

	OnCommandSave(command : string){
		const { dispatch } = this.props;
		dispatch(recentCommands.actions.saveLocalCommand(command));
	}


	render() {
		const { commands, onBack } = this.props;
		const { searching, query } = this.state;


		var DOMCommands = [];
		var i = 0;

		var filteredCommands = commands;

		// TODO: make this more efficiently
		if (!isNullOrEmpty(query))
			filteredCommands = filteredCommands.filter(command => command.Cmnd.includes(query));

		filteredCommands.forEach(command => {
			DOMCommands.push(
				<Command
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
			}} flex={1} type={'text'} value={query} name={"query"} onChange={(v) => this.setState(v)}/>
		);

		// if searching show input if not, show subtitle
		var header = searching ? searchInput : <Subtitle> History </Subtitle>;


		return (
			<VerticalLayout>
				<HorizontalLayout>
					<CIconButton flex={0} type={'back'} onClick={onBack}/>
					{header}
					<CIconButton flex={0} type={'search'} onClick={() => this.setState({searching:!searching})}/>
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

export default connect(mapStateToProps)(RecentCommands);
