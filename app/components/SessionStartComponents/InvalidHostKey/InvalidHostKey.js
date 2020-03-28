import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import ssh from '../../../Services/SSH/index';
import { HorizontalLayout, VerticalLayout } from '../../BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../BuildingBlocks/GUI/IconButton';
import { ClickableDiv } from '../../BuildingBlocks/GUI/ClickableDiv';
import { Input } from '../../BuildingBlocks/GUI/Input';
import { Subtitle } from '../../BuildingBlocks/GUI/Subtitle';
import { Theme } from '../../../Themes/Themes';
import { Layout2 } from '../../BuildingBlocks/GUI/Layouts/Layout2';
import { KnownHosts } from '../../../NonReduxServices/KnownHosts';

export interface InvalidHostKeyProps extends DispatchableComponentInterface {

}

export interface InvalidHostKeyState extends DispatchableComponentInterface {

}


class InvalidHostKey extends React.Component<InvalidHostKeyProps, InvalidHostKeyState> {

	knownHost;
	constructor(props) {
		super(props);

		this.knownHost = new KnownHosts();
		this.state = {
			res: ''
		};
	}

	componentWillMount() {


	}

	onConfirmation(val) {
		this.setState(val);
	}

	onResponse() {
		const { dispatch, server, hashedKey } = this.props;
		const { res } = this.state;
		if (res.toUpperCase() === 'YES' || res.toUpperCase() === 'Y') {
			dispatch(ssh.dispatchActions().acceptHost(server.host, hashedKey));
			dispatch(ssh.dispatchActions().startConnection());
		}
	}

	onKeyDown(key: string) {
		if (key === 'Enter') {
			this.onResponse();
		}
	}

	onBack() {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().disconnect());
	}


	render() {
		const { hashedKey, server } = this.props;



		return (
			<Layout2 style={{
				backgroundColor:Theme.plugin.backgroundColor,
				height: '100%'
			}}>
				<ClickableDiv size={30} style={{ height: '100%' }} onClick={() => this.onBack()}>
					<HorizontalLayout>
						<CIconButton onClick={() => this.onBack()} type={'back'}/>
						<Subtitle> back </Subtitle>
					</HorizontalLayout>
				</ClickableDiv>

				<Layout2 style={{ backgroundColor: Theme.plugin.backgroundColor }}>
					<div >

					</div>
					<div >
						<Subtitle> <p> The host: {server.host} has a key not know in your system
							that means that someone might be impersonating your system,
							if not, you can edit the file for know_host founded in {this.knownHost.getKnownHostFile()} </p> </Subtitle>
					</div>
					<div >

					</div>
				</Layout2>

			</Layout2>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(InvalidHostKey);
