import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import ssh from '../../../Services/SSH/index';
import ValidateNewServer from '../ValidateNewServer/ValidateNewServer';
import SessionSelect from '../SessionSelect/SessionSelect';
import { SSH_STATES } from '../../../Services/SSH/ssh.reducer';
import AdminMenu from '../../AdminMenu/AdminMenu';
import MainScreen from '../../MainScreen/MainScreen';
import { Loading } from '../../BuildingBlocks/GUI/Loading';
import InvalidHostKey from '../InvalidHostKey/InvalidHostKey';

export interface ValidateNewServerProps extends DispatchableComponentInterface {
	state : string;
}


class FlowControl extends React.Component<ValidateNewServerProps, any> {

	componentWillMount() {
		const { dispatch } = this.props;
		console.log("CONTEXT", this.context);
		if (this.props.state === SSH_STATES.VALID_KEY){
			dispatch(ssh.dispatchActions().startConnection());
		}
	}

	shouldComponentUpdate(nextProps, nextState){
		const { dispatch } = this.props;
		if (nextProps.state === SSH_STATES.VALID_KEY){
			dispatch(ssh.dispatchActions().startConnection());
			return false;
		}
		return true;
	}

	render() {
		var debug = true;


		// if (debug)
		// 	return (
		// 		<ValidateNewServer hashedKey={"abc"}/>
		// 	);

		const { state, waiting } = this.props;

		switch (state) {
			case SSH_STATES.LOGGED_OUT:
				return (<AdminMenu/>);
			case SSH_STATES.CONNECTED_WITH_SESSION:
				return (<MainScreen/>);
			case SSH_STATES.VALID_KEY:
				return (<Loading/>);
			case SSH_STATES.VERIFYING:
				return (<ValidateNewServer/>);
			case SSH_STATES.INVALID_KEY:
				return (<InvalidHostKey/>);
			case SSH_STATES.CONNECTED_NO_SESSION:
				if (waiting)
					return (<Loading/>);
				return (<SessionSelect/>);
			default:
				return (<p> Loading </p>);
		}
	}
}


function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(FlowControl);
//export default connect(mapStateToProps)(FlowControl);



