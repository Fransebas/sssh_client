import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Title } from '../BuildingBlocks/GUI/Title';
import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';

import { Container, Section, Bar } from 'react-simple-resizer';
import Add from '@material-ui/icons/Add';
import { Theme } from '../../Themes/Themes';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import ChevronRight from '@material-ui/icons/ChevronRight';
import { ButtonModal } from '../BuildingBlocks/Modal/modal-variants';
import ServerCreator from '../ServerCreator/ServerCreator';

import localStorage from '../../Services/LocalStorage';
import KeyCreation from '../KeyCreation/KeyCreation';
import { Server } from '../../Models/Server';

import { getRandomStr } from '../../NonReduxServices/Random';
import StoredKey from '../StoredKey/StoredKey';
import { Key } from '../../Models/Key';
import ServerList from './ServerList';

import { Layout2 } from '../BuildingBlocks/GUI/Layouts/Layout2';

import PluginSection from './Plugins/PluginSection';

import { modulesSingleton } from '../../NonReduxServices/Modules/Modules'
import PluginList from './Plugins/PluginList';
import Plugins from '../../Services/Plugins';

const parentDivStyle = {
	padding: '20px',
	// margin: "25% auto", /* 15% from the top and centered */
	height: '100%'
};

const styleFull = {
	height: '100%',
	width: '100%'
};

const serversListDimensions = {
	height: '100%',
	width: '30%'
};

const divStyle = {
	backgroundColor: Theme.plugin.backgroundColor,
	...styleFull
};

const barStyle = {
	background: '#d0d0d0'
	// cursor: 'col-resize'
};

function KeyList({ keys, onEditClick }) {
	var keysDom = [];
	for (const key in keys) {
		var sshkey = keys[key];
		keysDom.push(
			<StoredKey {...sshkey}
			           onClick={(d) => onEditClick(d)}>
			</StoredKey>
		);
	}

	return (
		<div style={divStyle}>
			<Title> Keys </Title>
			{keysDom}
		</div>
	);
}

function KeysSection({ onAddClick, onShowClick }) {

	return (
		<>
			<Subtitle> Keys </Subtitle>
			<SelectableItem onClick={onShowClick}>
				<Subtitle> Show list </Subtitle>
				<ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
			</SelectableItem>
			<SelectableItem onClick={onAddClick}>
				<Subtitle> Create new </Subtitle>
				<Add htmlColor={Theme.plugin.color} fontSize="small"> </Add>
			</SelectableItem>
		</>
	);
}

function ServerSection({ onAddClick, onQuickClick, onShowClick }) {

	return (
		<>
			<Subtitle> Servers </Subtitle>

			<SelectableItem onClick={onShowClick}>
				<Subtitle> Show list </Subtitle>
				<ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
			</SelectableItem>

			<SelectableItem onClick={onAddClick}>
				<Subtitle> Create new </Subtitle>
				<Add htmlColor={Theme.plugin.color} fontSize="small"> </Add>
			</SelectableItem>

			<SelectableItem onClick={onQuickClick}>
				<Subtitle> Quick connection </Subtitle>
				<ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
			</SelectableItem>
		</>
	);

}


class AdminMenu extends Component {

	constructor(props) {
		super(props);
		this.state = {
			showServerCreation: false,
			showKeyCreation: false,
			server: {
				id: '',
				username: '',
				password: '',
				host: 'localhost',
				name: '',
				port: 2222,
				keyid: null,
				key: {
					name: '',
					privateKey: '',
					passphrase: '',
					id: null
				}
			},
			key: {
				name: '',
				privateKey: '',
				passphrase: '',
				id: null
			},
			editKey: false,
			showList: 'servers'
		};
	}

	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(localStorage.dispatchActions().getServers());
		dispatch(localStorage.dispatchActions().getKeys());

		dispatch(Plugins.dispatchActions().load());
	}

	hideModal() {
		this.setState({ showServerCreation: false, showKeyCreation: false });
	}

	onAddServer() {
		const { server } = this.state;
		server.id = getRandomStr(25);
		this.setState({ server });
		this.showServerModal();
	}

	onKeyEdit(key: Key) {
		this.setState({ key, editKey: true });
		this.showKeyModal();
	}

	onServerEdit(server: Server) {
		this.setState({ server });
		this.showServerModal();
	}

	showServerModal() {

		this.setState({ showServerCreation: true });
	}

	onAddKey() {
		var key = {
			name: '',
			privateKey: '',
			passphrase: '',
			id: getRandomStr(25)
		};
		this.setState({ key, editKey: false });
		this.showKeyModal();
	}

	showKeyModal() {
		this.setState({ showKeyCreation: true });
	}

	onLoginChange(server) {
		this.setState({ server });
	}

	onKeyChange(key) {
		this.setState({ key });
	}

	onNewServer() {
		const { dispatch } = this.props;
		const { server } = this.state;
		this.hideModal();


		dispatch(localStorage.dispatchActions().storeServer(server));
	}

	onNewKey() {
		const { dispatch } = this.props;
		const { key } = this.state;
		this.hideModal();
		dispatch(localStorage.dispatchActions().storeKey(key));
	}


	render() {
		const { servers, keys, dispatch } = this.props;
		const { showServerCreation, showKeyCreation, showList, server, key, editKey } = this.state;

		var listShowing = null;
		if (showList === 'servers')
			listShowing = <ServerList servers={servers} onEditClick={(s) => this.onServerEdit(s)}/>;
		if (showList === 'keys')
			listShowing = <KeyList keys={keys} onEditClick={(k) => this.onKeyEdit(k)}/>;
		if (showList === 'plugins') {
			listShowing = (<PluginList/>);
		}

		return (
			<div style={divStyle}>

				<Container style={styleFull}>

					<Section style={{
						height: '100%',
						width: '70%'
					}}>

						<ButtonModal show={showServerCreation} onCancel={() => this.hideModal()}
						             onAccept={() => this.onNewServer()}>
							<ServerCreator {...server}
							               key={server.key}
							               onChange={(server) => this.onLoginChange(server)}/>
						</ButtonModal>

						<ButtonModal style={{
							//height:"80%"
						}} show={showKeyCreation} onCancel={() => this.hideModal()}
						             onAccept={() => this.onNewKey()}>
							<KeyCreation isEdit={editKey} {...key} onChange={(k) => this.onKeyChange(k)}/>
						</ButtonModal>

						<div style={parentDivStyle} id={"here"}>


							<Layout2>
								<Title size={50}> SSSH super secure shell </Title>
								<Layout2 side={'width'}>
									<ServerSection onAddClick={() => this.onAddServer()}
									               onShowClick={() => this.setState({ showList: 'servers' })}/>
									<KeysSection onAddClick={() => this.onAddKey()}
									             onShowClick={() => this.setState({ showList: 'keys' })}/>
								</Layout2>

								<Layout2 side={'width'}>
									<PluginSection onShowClick={() => this.setState({ showList: 'plugins' })}/>
									<div>

									</div>
								</Layout2>
							</Layout2>

						</div>

					</Section>
					<Bar size={1} style={barStyle}/>


					<Section style={serversListDimensions} defaultSize={400}>
						{listShowing}
					</Section>

				</Container>

			</div>
		);

	}
}


function mapStateToProps(state) {
	return {
		...state.commandsList,
		...state.localStorage
	};
}

export default connect(mapStateToProps)(AdminMenu);
