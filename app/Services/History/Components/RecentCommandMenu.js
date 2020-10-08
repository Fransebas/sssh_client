import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import { Theme } from '../../../Themes/Themes';
import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { ClickableDiv } from '../../../components/BuildingBlocks/GUI/ClickableDiv';
import RecentCommands from './RecentCommands.coponent';
import LocalRecentCommands from './LocalRecentCommands.component';
import './RecentCommands.css';

const parentDiv = {
	width: '100%',
	height: '100%',
	overflowX: 'scroll',
	overflowY: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor
};


const MENUS_STATES = {
	MENU: 'MENU',
	RECENT_COMMANDS: 'RECENT_COMMANDS',
	LOCAL_FAVORITES: 'LOCAL_FAVORITES'
};

class RecentCommandsMenu extends Component {

	constructor(props) {
		super(props);
		this.state = {
			state: MENUS_STATES.RECENT_COMMANDS
		};
	}


	render() {
		const { state } = this.state;

		var menu = (
			<VerticalLayout>
				<Subtitle> History Menu </Subtitle>
				<ClickableDiv onClick={() => this.setState({ state: MENUS_STATES.RECENT_COMMANDS })}>
					<HorizontalLayout>
						<Subtitle> History </Subtitle>
						<CIconButton type={'arrowright'}
						             onClick={() => this.setState({ state: MENUS_STATES.RECENT_COMMANDS })}/>
					</HorizontalLayout>
				</ClickableDiv>
				<ClickableDiv onClick={() => this.setState({ state: MENUS_STATES.LOCAL_FAVORITES })}>
					<HorizontalLayout>
						<Subtitle> Local Favorites </Subtitle>
						<CIconButton type={'arrowright'} onClick={() => this.setState({ state: MENUS_STATES.LOCAL_FAVORITES })}/>
					</HorizontalLayout>
				</ClickableDiv>
			</VerticalLayout>
		);

		switch (state) {
			case MENUS_STATES.MENU:
				return (<>{ menu }</>);
			case MENUS_STATES.RECENT_COMMANDS:
				return (<RecentCommands onBack={() => this.setState({ state: MENUS_STATES.MENU })}/>);
			case MENUS_STATES.LOCAL_FAVORITES:
				return (<LocalRecentCommands onBack={() => this.setState({ state: MENUS_STATES.MENU })}/>);
			default:
				return (<>{ menu }</>);
		}
	}
}

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(RecentCommandsMenu);
