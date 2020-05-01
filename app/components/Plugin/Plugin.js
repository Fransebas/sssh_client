import { Component } from 'react';
import React from 'react';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { goldenLayoutSingleton } from "../../NonReduxServices/GoldenLayout/GoldenLayoutSingleton"

export class Plugin extends Component {

	componentDidMount(){

	}

	setDragSource(element){
		const { name } = this.props;
		var newItemConfig = {
			type: 'react-component',
			component: name,
		};
		goldenLayoutSingleton.createDragSource(element, newItemConfig);
	}

	render() {
		const { name } = this.props;
		return (
			<div style={{
				height: '40',
				width: '100%'
			}}
			     ref={r => this.setDragSource(r)}
			>
				<Subtitle> {name} </Subtitle>
			</div>
		);
	}
}
