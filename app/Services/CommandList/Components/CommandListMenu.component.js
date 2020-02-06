import React, { Component, useState } from 'react';
import { connect } from 'react-redux';

import { HorizontalLayout, VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';

import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { ClickableDiv } from '../../../components/BuildingBlocks/GUI/ClickableDiv';

import CommandsList from './CommandList';
import LocalCommandList from './LocalCommandList.component';
import ResizeObserver from 'react-resize-observer';

const MENUS_STATES = {
	MENU: 'MENU',
	COMMAND_LIST: 'COMMAND_LIST',
	LOCAL_FAVORITES: 'LOCAL_FAVORITES'
};

class CommandListMenu extends Component {

	constructor(props) {
		super(props);
		this.state = {
			state: MENUS_STATES.COMMAND_LIST,
			width:100,
			height:100
		};
	}


	render() {
		const { state, height, width } = this.state;

		var menu = (
			<VerticalLayout>
				<Subtitle> System Commands Menu </Subtitle>
				<ClickableDiv onClick={() => this.setState({ state: MENUS_STATES.COMMAND_LIST })}>
					<HorizontalLayout>
						<Subtitle> System Commands </Subtitle>
						<CIconButton type={'arrowright'}
						             onClick={() => this.setState({ state: MENUS_STATES.COMMAND_LIST })}/>
					</HorizontalLayout>
				</ClickableDiv>
				<ClickableDiv onClick={() => this.setState({ state: MENUS_STATES.LOCAL_FAVORITES })}>
					<HorizontalLayout>
						<Subtitle> Local Favorites </Subtitle>
						<CIconButton type={'arrowright'}
						             onClick={() => this.setState({ state: MENUS_STATES.LOCAL_FAVORITES })}/>
					</HorizontalLayout>
				</ClickableDiv>
			</VerticalLayout>
		);

		var element;

		switch (state) {
			case MENUS_STATES.MENU:
				element = (<>{menu}</>);
				break;
			case MENUS_STATES.COMMAND_LIST:
				element = (<CommandsList height={height} width={width} onBack={() => this.setState({ state: MENUS_STATES.MENU })}/>);
				break;
			case MENUS_STATES.LOCAL_FAVORITES:
				element = <LocalCommandList List onBack={() => this.setState({ state: MENUS_STATES.MENU })}> </LocalCommandList>;
				break;
			default:
				element = (<>{menu}</>);
		}

		return (<>
			{element}
		</>);
	}
}

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(CommandListMenu);
