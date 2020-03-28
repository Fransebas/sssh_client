import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import ssh from '../../../Services/SSH/index';
import { HorizontalLayout, VerticalLayout } from '../../BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../BuildingBlocks/GUI/IconButton';
import { ClickableDiv } from '../../BuildingBlocks/GUI/ClickableDiv';
import { Input } from '../../BuildingBlocks/GUI/Input';
import { Subtitle } from '../../BuildingBlocks/GUI/Subtitle';
import { Server } from '../../../Models/Server';
import { Theme } from '../../../Themes/Themes';
import { Layout2 } from '../../BuildingBlocks/GUI/Layouts/Layout2';

export interface ValidateNewServerProps extends DispatchableComponentInterface {
	server: Server;
	hashedKey: string;
}

export interface ValidateNewServerState extends DispatchableComponentInterface {
	res: string;
}


class ValidateNewServer extends React.Component<ValidateNewServerProps, ValidateNewServerState> {

	constructor(props) {
		super(props);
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
		//const { hashedKey, server } = this.props;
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
						<Subtitle> Host: {server.host}</Subtitle>
						<Subtitle> The key SHA256 fingerprint is {hashedKey} </Subtitle>
						<Input type={'text'} name={'res'} onChange={(val) => this.onConfirmation(val)}
						       onKeyDown={(key: string) => this.onKeyDown(key)}>
							Do you wish to continue? (Y/N)
						</Input>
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

export default connect(mapStateToProps)(ValidateNewServer);



