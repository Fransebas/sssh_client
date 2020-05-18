import StoredServer from '../StoredServer/StoredServer';
import { Title } from '../BuildingBlocks/GUI/Title';
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { ErrorText } from '../BuildingBlocks/GUI/ErrorText';
import { Loading } from '../BuildingBlocks/GUI/Loading';
import { Theme } from '../../Themes/Themes';
import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';
import { Scroller } from '../BuildingBlocks/GUI/Scroller';

class ServerList extends Component {

	constructor(props) {
		super(props);
		this.state = {
			width: 100,
			height: 100
		};
	}

	render() {
		const { servers, onEditClick, connectionStatus } = this.props;
		const { width, height } = this.state;
		var serversDom = [];
		for (const key in servers) {
			var server = servers[key];
			serversDom.push(
				<StoredServer  {...server} onEdit={onEditClick}>

				</StoredServer>
			);
		}


		return (
			<Layout2>
				<Title size={28}> Servers </Title>

				<Scroller>
					{serversDom}
				</Scroller>

				<div size={40} style={{
					height: '100%',
					borderTop: '1px solid ' + Theme.detailsColor,
					backgroundColor: Theme.plugin.backgroundColor
				}}>
					{connectionStatus.isConnecting ? <Loading> </Loading> : null}
					<ErrorText> {connectionStatus.errorMessage}</ErrorText>
				</div>

			</Layout2>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(ServerList);
