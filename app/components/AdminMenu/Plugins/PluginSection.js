import { Subtitle } from '../../BuildingBlocks/GUI/Subtitle';
import { SelectableItem } from '../../BuildingBlocks/GUI/SelectableItem';
import ChevronRight from '@material-ui/core/SvgIcon/SvgIcon';
import { Theme } from '../../../Themes/Themes';
import React, { Component } from 'react';
import { CIconButton } from '../../BuildingBlocks/GUI/IconButton';
import Plugins from '../../../Services/Plugins/index';
import { connect } from 'react-redux';



class PluginSection extends Component {

	onLoadList(){
		const { dispatch } = this.props;
		dispatch(Plugins.dispatchActions().load());
	}

	render(){
		const { onShowClick } = this.props;
		return (
			<>
				<Subtitle> Plugin Section </Subtitle>
				<SelectableItem onClick={onShowClick}>
					<Subtitle> Show list </Subtitle>
					<ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
				</SelectableItem>
				<SelectableItem onClick={() => this.onLoadList()}>
					<Subtitle> Reload </Subtitle>
					<CIconButton type={'add'} onClick={() => this.onLoadList()}/>
				</SelectableItem>
			</>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.plugins
	};
}

export default connect(mapStateToProps)(PluginSection);

//
// export function PluginList({ plugins }) {
// 	var pluginsDom = [];
//
// 	plugins.forEach((plugin) => {
// 		pluginsDom.push((<Plugin name={plugin.getName()}/>));
// 	});
//
// 	return (
// 		<div >
// 			<Title> Keys </Title>
// 			{pluginsDom}
// 		</div>
// 	);
// }
