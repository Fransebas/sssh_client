import React, { Component } from 'react';
import { connect } from 'react-redux';

import { Theme } from '../../Themes/Themes';
import { Title } from '../BuildingBlocks/GUI/Title';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { Text } from '../BuildingBlocks/GUI/Text';
import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';

import ChevronRight from '@material-ui/icons/ChevronRight';
import Menu from '@material-ui/icons/Menu';
import Delete from '@material-ui/icons/Delete';
import Edit from '@material-ui/icons/Edit';
import IconButton from '@material-ui/core/IconButton/IconButton';

import localStorage from '../../Services/LocalStorage';
import ssh from '../../Services/SSH';
import { Server } from '../../Models/Server';

const divStyle = {
	backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color
};

export class StoredServer extends Component {

	constructor(props) {
		super(props);
		this.state = {
			showOptions: false,
			loading : false
		};
	}

	returnServer(): Server {
		const { keys } = this.props;
		const { name, host, username, password, port, keyid } = this.props;
		var key = keyid ? keys[keyid] : null;
		return { name, host, username, password, key, keyid, port };
	}

	onClick() {
		const { dispatch } = this.props;

		this.setState({
			loading : true
		});

		dispatch(ssh.dispatchActions().selectServer(this.returnServer()), { resolve: () => null });
		dispatch(ssh.dispatchActions().verifyConnection(this.returnServer()), { resolve: () => this.setState({loading : false}) });
		//dispatch(ssh.dispatchActions().startConnection(this.returnServer()));
	}

	onDeleteClick(e) {
		e.stopPropagation();
		const { dispatch } = this.props;
		dispatch(localStorage.dispatchActions().deleteServer(this.returnServer()));
	}

	toggleOptions(e) {
		e.stopPropagation();
		const { showOptions } = this.state;
		this.setState({ showOptions: !showOptions });
	}

	render() {
		const { showOptions, loading } = this.state;
		const {
			name, host, username, onEdit = () => {
			}
		} = this.props;
		const options = (
			<>
				<IconButton onClick={(e) => {
					e.stopPropagation();
					this.onDeleteClick(e);
				}}>
					<Delete htmlColor={Theme.plugin.color}> </Delete>
				</IconButton>
				<IconButton onClick={(e) => {
					e.stopPropagation();
					onEdit(this.returnServer());
				}}>
					<Edit htmlColor={Theme.plugin.color}> </Edit>
				</IconButton>
			</>
		);

		return (


			<SelectableItem onClick={() => this.onClick(this.returnServer())}>
				<div style={{
					padding: '10px'
				}}>
					<Title> {name} </Title>
					<Subtitle> Route: {host} </Subtitle>
					<Text> User: {username} </Text>
				</div>

				<React.Fragment>

					{showOptions ? options : null}

					<IconButton onClick={(e) => this.toggleOptions(e)}>
						<Menu htmlColor={Theme.plugin.color}> </Menu>
					</IconButton>

					<IconButton>
						<ChevronRight htmlColor={Theme.plugin.color}> </ChevronRight>
					</IconButton>

				</React.Fragment>
			</SelectableItem>
		);
	}

}

function mapStateToProps(state) {
	return {
		...state.localStorage
	};
}

export default connect(mapStateToProps)(StoredServer);
