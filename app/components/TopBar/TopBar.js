import React, { Component } from 'react';
import {connect} from 'react-redux';

import { Theme } from '../../Themes/Themes';

import ArrowBack from '@material-ui/icons/ArrowBack';
import ApplicationSettings from '@material-ui/icons/SettingsApplications';
import IconButton from '@material-ui/core/IconButton/IconButton';
import { ButtonModal } from '../BuildingBlocks/Modal/modal-variants';
import ServerConfig from '../ServerConfig/ServerConfig';
import ssh from '../../Services/SSH';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';
import type { ComponentInterface } from '../../Models/model.utils';
import type { SessionModel } from '../../Models/Session';


var divStyle = {
	height: '100%',
	width: '100%',
	display: 'flex',
	justifyContent: 'space-between',
	color: Theme.plugin.color,
	backgroundColor: Theme.plugin.backgroundColor,
	alignItems: 'center',
	borderBottom: '1px solid ' + Theme.detailsColor,
};

var topItem = {};

interface TopBarProps extends ComponentInterface {
	session: SessionModel;
}

export class TopBar extends React.Component<TopBarProps, any> {

	constructor(props) {
		super(props);
		this.state = {
			showConfigModal: false
		};
	}

	showConfig() {
		this.setState({ showConfigModal: true });
	}

	hideConfig() {
		this.setState({ showConfigModal: false });
	}

	onBackButton() {
		const { dispatch } = this.props;
		console.log("ABCHHHHHHHHHHHHHH");
		dispatch(ssh.dispatchActions().disconnect());
	}

	render() {
		const { session , showPluginMenu, server} = this.props;
		const { showConfigModal,  } = this.state;

		console.log('showConfigModal', showConfigModal);

		return (
			<div style={divStyle}>
				<ButtonModal style={{
					height:"80%"
				}} show={showConfigModal} onCancel={() => this.hideConfig()}>
					<ServerConfig> </ServerConfig>
				</ButtonModal>
				<div className="item">

					<CIconButton type={"back" } onClick={() => this.onBackButton()}>
					</CIconButton>


				</div>

				<div className="item"> {server.username}  @ {server.host} in session : { session?.Name } </div>

				<div className="item">
					<CIconButton onClick={() => this.showConfig()} type={"settings"}/>
					<CIconButton type={"library_add"} onClick={showPluginMenu}/>
				</div>
			</div>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(TopBar);
