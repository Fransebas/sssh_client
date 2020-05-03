import { Component } from 'react';
import React from 'react';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { flexLayoutSingleton } from '../../NonReduxServices/FlexLayout/FlexLayoutSingleton';
import type { ConfigPart } from '../DockerLayout/DockerProps';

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
			<div style={{
				height: '40',
				width: '100%'
			}}
			     onClick={() => this.startDragSource()}
			>
				<Subtitle> {name} </Subtitle>
			</div>
		);
	}
}
