import React, { Component } from 'react';
import { connect } from 'react-redux';
import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';
import { Title } from '../BuildingBlocks/GUI/Title';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { Text } from '../BuildingBlocks/GUI/Text';

import ChevronRight from '@material-ui/icons/ChevronRight';
import Menu from '@material-ui/icons/Menu';

import Delete from '@material-ui/icons/Delete';
import Edit from '@material-ui/icons/Edit';

import { Theme } from '../../Themes/Themes';
import localStorage from '../../Services/LocalStorage';
import ssh from '../../Services/SSH';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';


class StoredKey extends Component {

	constructor(props) {
		super(props);
		this.state = {
			showOptions: false
		};
	}

	onDeleteClick(e) {
		e.stopPropagation();
		const { dispatch } = this.props;
		const { name, privateKey, passphrase } = this.props;
		// dispatch(localStorage.dispatchActions().deleteServer({ name, host, username, password }))
	}


	toggleOptions(e) {
		e.stopPropagation();
		const { showOptions } = this.state;
		this.setState({ showOptions: !showOptions });
	}

	render() {

		const { showOptions } = this.state;
		const {
			name, privateKey, passphrase, onClick, id, onEdit = () => {
			}
		} = this.props;

		const options = (
			<>
				<CIconButton onClick={(e) => this.onDeleteClick(e)} type={'delete'}>
				</CIconButton>
				<CIconButton onClick={onEdit({ name, privateKey, passphrase, id })} type={'edit'}>

				</CIconButton>
			</>
		);

		return (
			<SelectableItem onClick={() => onClick({ name, privateKey, passphrase, id })}>
				<div style={{
					padding: '10px'
				}}>
					<Title> {name} </Title>
				</div>

				<>
					{showOptions ? options : null}
					<CIconButton onClick={(e) => this.toggleOptions(e)} type={"menu"}>
					</CIconButton>
				</>
			</SelectableItem>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.localStorage
	};
}

export default connect(mapStateToProps)(StoredKey);
