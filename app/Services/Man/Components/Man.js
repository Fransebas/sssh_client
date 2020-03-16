import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Theme } from '../../../Themes/Themes';
import { Loading } from '../../../components/BuildingBlocks/GUI/Loading';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { Text } from '../../../components/BuildingBlocks/GUI/Text';
import { VerticalLayout } from '../../../components/BuildingBlocks/GUI/Layouts/Layouts';


const parentDiv = {
	width: '100%',
	height: '100%',
	overflowX: 'scroll',
	overflowY: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor,
	fontFamily: Theme.fontFamily,
	color: Theme.plugin.color,
	whiteSpace: 'pre'
};

class Man extends Component {


	render() {
		const { manpage } = this.props;

		if (manpage === '' || manpage === null || manpage === undefined)
			return (
				<div style={{
					height: '100%',
					width: '100%',
					display: 'flex',
					justifyContent: 'center',
					alignItems: 'center'
				}}>
					<VerticalLayout justify={"center"}>
						<Subtitle> Manuals </Subtitle>
						<Text> Here you can visualize a command manual </Text>
					</VerticalLayout>
				</div>);

		// if (manpage === '' || manpage === null || manpage === undefined)
		// 	return (<Loading/>);

		return (
			<div style={parentDiv} dangerouslySetInnerHTML={{ __html: manpage }}>
			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.man
		//socket: state.socket
	};
}

export default connect(mapStateToProps)(Man);
