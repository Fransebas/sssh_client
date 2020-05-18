import { Component } from 'react';
import { connect } from 'react-redux';
import React from 'react';
import { Plugin } from './Plugin';
import { Title } from '../BuildingBlocks/GUI/Title';
import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';
import { Theme } from '../../Themes/Themes';

class PluginBar extends Component {


	render() {
		const { plugins, onHideClick } = this.props;
		var pluginsDom = plugins.map((plugin) => (
			<Plugin key={'Plugin-' + name} name={plugin}/>
		));
		return (

			<Layout2 style={{
				width: '210px',
				backgroundColor: Theme.plugin.backgroundColor
			}}>
				<Layout2 size={40} side={'width'} style={{
					backgroundColor: Theme.plugin.backgroundColor
				}}>
					<CIconButton type={'arrowright'} size={25} onClick={onHideClick}/>
					<Title> Plugins </Title>

				</Layout2>

				<div>
					{pluginsDom}
				</div>

			</Layout2>

		);
	}
}

function mapStateToProps(state) {
	return {
		...state.plugins
	};
}

export default connect(mapStateToProps)(PluginBar);
