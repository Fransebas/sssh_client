import { Constants } from '../../reducers/Utils';

export const sshConstants = {
	...Constants('SSH', [
		'CONNECT',
		'SESSION_SELECT',
		'GET_SESSIONS',
		'DISCONNECT',
	]),
	SERVER_SELECTED: 'SERVER_SELECTED',
	DISCONNECT : 'DISCONNECT',
};
