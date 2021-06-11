import React, { Component } from 'react';
import { connect } from 'react-redux';
import terminal from '../../Terminal/index';
import { FastList } from '../../../components/BuildingBlocks/AbstractionLayer/List';
import type { CommandModel, ComponentInterface } from '../../../Models/model.utils';
import { Command } from '../../../components/ComonComponents/Command';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { Input } from '../../../components/BuildingBlocks/GUI/Input';
import ResizeObserver from 'react-resize-observer';
import { globalAPI } from '../../../NonReduxServices/API/API';
import { commandListActions } from '../CommandList.service';
import { foreignModuleConstants } from '../CommandList.constants';


function isNullOrEmpty(s: string) {
	return s === '' || s === null || s === undefined;
}

interface CommandsListProps extends ComponentInterface {
	commands: CommandModel[];
	onBack: () => void;
}

interface CommandsListState extends ComponentInterface {
	searching: boolean;
}

class CommandsList extends React.Component<CommandsListProps, CommandsListState> {

	constructor(props) {
		super(props);
		this.state = {
			searching: false,
			query: '',
			height: 100,
			width:100
		};
	}


	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(commandListActions.getCommands());
	}

	OnRunComndClick(command) {
		const { dispatch } = this.props;

		// TODO: change this with send message
		dispatch(terminal.dispatchActions().write(command));
	}

	OnInfoComndClick(command) {
		const { dispatch } = this.props;
		globalAPI.sendMessage(foreignModuleConstants.MAN.FETCH_MANUAL, command, dispatch);
		//dispatch(manActions.getManPage(command));
	}

	OnSaveClick(command) {
		const { dispatch } = this.props;
		dispatch(commandListActions.saveLocalCommand(command));
	}


	render() {
		const { commands = [], onBack } = this.props;
		const { searching, query, height, width } = this.state;
		var DOMCommands = [];
		var i = 0;

		if (!isNullOrEmpty(query)) {
			commands.forEach((command: CommandModel) => {
				if (command.Cmnd.includes(query))
					DOMCommands.push(
						<Command
							key={command.Cmnd + i}
							command={command.Cmnd}
							onRunClick={(cmnd) => this.OnRunComndClick(cmnd)}
							onInfoClick={(cmnd) => this.OnInfoComndClick(cmnd)}
							onSaveClick={(cmnd) => this.OnSaveClick(cmnd)}
						>
						</Command>);
				i++;
			});
		} else {
			commands.forEach((command: CommandModel) => {
				DOMCommands.push(
					<Command
						key={command.Cmnd + i}
						command={command.Cmnd}
						onRunClick={(cmnd) => this.OnRunComndClick(cmnd)}
						onInfoClick={(cmnd) => this.OnInfoComndClick(cmnd)}
						onSaveClick={(cmnd) => this.OnSaveClick(cmnd)}
					>
					</Command>);
				i++;
			});
		}
		var searchInput = (
			<Input style={{
				width: '100%'
			}} name={'query'} value={query} flex={1} type={'text'} onChange={(v) => this.setState(v)}/>
		);
		// if searching show input if not, show subtitle
		var header = searching ? searchInput : <Subtitle> System Commands </Subtitle>;

		return (
			<div style={{
				width: '100%',
				height: '100%',
				position:"relative"
			}}>
				<ResizeObserver onResize={({ width, height }) => this.setState({ width, height }) }> </ResizeObserver>

				<HorizontalLayout style={{
					height: 35
				}}>
					<CIconButton flex={0} type={'back'} onClick={onBack}/>
					{header}
					<CIconButton flex={0} type={'search'} onClick={() => this.setState({ searching: !searching })}/>
				</HorizontalLayout>
				<div style={{
					height: height - 35,
					width
				}}>
					<FastList elementSize={25} elements={DOMCommands}/>
				</div>
			</div>
		);
	}
}

function mapStateToProps(state) {

	return {
		...state
	};
}

export default connect(mapStateToProps)(CommandsList);
