import StoredServer from '../StoredServer/StoredServer';
import { Title } from '../BuildingBlocks/GUI/Title';
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { VerticalLayout } from '../BuildingBlocks/GUI/Layouts/Layouts';
import { ErrorText } from '../BuildingBlocks/GUI/ErrorText';
import { Loading } from '../BuildingBlocks/GUI/Loading';
import { Theme } from '../../Themes/Themes';
import ResizeObserver from 'react-resize-observer';
import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';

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
			<Layout2 out2>
				<Title size={28} > Servers </Title>

				<div style={{
					height:"100%",
					overflowY : "scroll"
				}}>
					{serversDom}
				</div>

				<div size={40} style={{
					height: "100%",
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
