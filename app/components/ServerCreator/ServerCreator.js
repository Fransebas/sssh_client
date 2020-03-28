import React, { Component } from 'react';
import { connect } from 'react-redux';
import ssh from '../../Services/SSH';
import { Input } from '../BuildingBlocks/GUI/Input';
import { Theme } from '../../Themes/Themes';
import localStorage from '../../Services/LocalStorage';
import { Selector } from '../BuildingBlocks/GUI/Selector';
import { Key } from '../../Models/Key';

const backgroundDiv = {
	backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color
};

export class ServerCreator extends Component {

	constructor(props) {
		super(props);
	}

	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(localStorage.dispatchActions().getKeys());
	}

	OnValueChange(value) {
		const { keys, username, password, host, name, port, onChange, keyid } = this.props;
		onChange && onChange({ username, password, host, name, port, keyid, ...value });
	}

	onKeySelected(val) {
		const { keys, username, password, host, name, port, onChange } = this.props;
		if (!val) {
			onChange && onChange({ keyid : null, username, password, name, port, host });
		} else {
			var keyid = val.value.id;
			onChange && onChange({ keyid, username, password, name, port, host });
		}
	}


	render() {
		const { keys, username, password, host, name, port, keyid, key } = this.props;
		var tags = [];
		var values = [];

		var selectedIndex = -1;
		var i = 0;
		for (const objkey in keys) {
			var val: Key = keys[objkey];
			if (objkey === keyid)
				selectedIndex = i;
			tags.push(val.name);
			values.push(val);
			i++;
		}

		var textStyle = {
			width : 100
		};

		return (
			<div style={backgroundDiv}>

				<Input textStyle={textStyle} id={"keycreation"}  name={'name'} type="text" value={name} onChange={(val) => this.OnValueChange(val)}> Name </Input>
				<Input textStyle={textStyle} name={'host'} type="text" value={host} onChange={(val) => this.OnValueChange(val)}> Host </Input>
				<Input textStyle={textStyle} name={'port'} type="text" value={port} onChange={(val) => this.OnValueChange(val)}> Port </Input>
				<Input textStyle={textStyle} name={'username'} type="text" value={username}
				       onChange={(val) => this.OnValueChange(val)}> Username </Input>
				<Input textStyle={textStyle} name={'password'} type="password" value={password}
				       onChange={(val) => this.OnValueChange(val)}> Password </Input>
				<Selector textStyle={textStyle} selected={keyid} tags={tags} values={values} selectedIndex={selectedIndex}
				          onChange={(val) => this.onKeySelected(val)}> Key </Selector>

			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.localStorage
	};
}

export default connect(mapStateToProps)(ServerCreator);
