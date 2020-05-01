import { Component } from 'react';
import { connect } from 'react-redux';
import React from 'react';
import { Plugin } from '../../Plugin/Plugin';
import { Title } from '../../BuildingBlocks/GUI/Title';

class PluginList extends Component {


	render(){
		const { plugins } = this.props;
		var pluginsDom = plugins.map((plugin) => (<Plugin key={"Plugin-" + name} name={plugin}/>));
		return (
			<div>
				<Title> Plugins </Title>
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

export default connect(mapStateToProps)(PluginList);
