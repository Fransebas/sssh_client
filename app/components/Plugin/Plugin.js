import { Component } from 'react';
import React from 'react';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';

export class Plugin extends Component {

	render() {
		const { name } = this.props;
		return (
			<div style={{
				height: '40',
				width: '100%'
			}}>
				<Subtitle> {name} </Subtitle>
			</div>
		);
	}
}
