import { Component } from 'react';
import { connect } from 'react-redux';
import React from 'react';
import { Plugin } from './Plugin';
import { Title } from '../BuildingBlocks/GUI/Title';
import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';

class PluginBar extends Component {


	render(){
		const { plugins, onHideClick } = this.props;
		var pluginsDom = plugins.map((plugin) => (
			<Plugin key={"Plugin-" + name} name={plugin}/>
		));
		return (
			<div style={{
				width : "200px"
			}}>
				<Layout2 side={"width"}>
					<CIconButton type={"arrowright"} size={25} onClick={onHideClick}/>
					<Title> Plugins </Title>
				</Layout2>
				{pluginsDom}
			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.plugins
	};
}

export default connect(mapStateToProps)(PluginBar);
