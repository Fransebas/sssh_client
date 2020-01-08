import { sshConstants } from './ssh.constants';

export const initialState = {
	server: null,
	sessionID : null,
	sessions: null,
	isConnected : false,
	session : null
};

const sshReducer = (state = initialState, action) => {
	switch (action.type) {
		case sshConstants.SSH_CONNECT_SUCCESS:
			return {
				...state,
				isConnected: action.isConnected
			};
		case sshConstants.SERVER_SELECTED:
			return {
				...state,
				server: action.server
			};
		case sshConstants.SSH_SESSION_SELECT_SUCCESS:
			return {
				...state,
				session : action.session,
			};
		case sshConstants.SSH_GET_SESSIONS_SUCCESS:
			return {
				...state,
				sessions : [...action.sessions]
			};
		default:
			return state;
	}
};

export default sshReducer;
