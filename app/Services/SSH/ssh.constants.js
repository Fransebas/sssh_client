import { Constants } from '../../reducers/Utils';

export const sshConstants = {
	...Constants('SSH', [
		'CONNECT',
		'GET_SESSIONS',
		'DISCONNECT',
		'VERIFY_CONNECTION',
		'ADD_HOST',
		'CHANGE_NAME',
		"DELETE_SESSION",
        "SESSION_SELECT"
	]),
	SERVER_SELECTED: 'SERVER_SELECTED',
	DISCONNECT : 'DISCONNECT',
    SSH_SESSION_SELECT : 'SSH_SESSION_SELECT'
};
