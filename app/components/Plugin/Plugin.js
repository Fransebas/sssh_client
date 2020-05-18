import { Component } from 'react';
import React from 'react';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { flexLayoutSingleton } from '../../NonReduxServices/FlexLayout/FlexLayoutSingleton';
import type { ConfigPart } from '../DockerLayout/DockerProps';
import { ClickableDiv } from '../BuildingBlocks/GUI/ClickableDiv';
import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';

export class Plugin extends Component {

	componentDidMount(){

	}

	startDragSource(){
		const { name } = this.props;
		var newItemConfig :ConfigPart = {
			type: 'component',
			name,
			componentName : name,
		};

		flexLayoutSingleton.createDragSource(newItemConfig);
	}

	render() {
		const { name } = this.props;
		return (
			<ClickableDiv style={{
				height: '40',
				width: '100%'
			}} onClick={() => this.startDragSource()}>
				<Layout2 side={"width"}>
					<Subtitle> {name} </Subtitle>
					<CIconButton size={25} type={"add"} onClick={() => this.startDragSource()} />
				</Layout2>
			</ClickableDiv>
		);
	}
}
