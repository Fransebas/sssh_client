import { sshConstants } from './ssh.constants';
import type { SessionModel } from '../../Models/Session';


export const SSH_STATES = {
	LOGGED_OUT: 'LOGGED_OUT', // Not connected to anything
	VERIFYING: 'VERIFYING', // The user needs to Verify the credentials
	VALID_KEY: 'VALID_KEY', // Start Connection then
	INVALID_KEY: 'INVALID_KEY', // The user or the computer needs to Verify the credentials
	CONNECTED_NO_SESSION: 'CONNECTED_NO_SESSION', // The connection is verified but no session is connected
	CONNECTED_WITH_SESSION: 'CONNECTED_WITH_SESSION' // The sessions has been selected

};

export const initialState = {
	server: null,
	sessionID: null,
	sessions: null,
	isConnected: false,
	session: null,
	state: SSH_STATES.LOGGED_OUT,
	hashedKey: '',
	verifyState: '',
	waiting: false,
	connectionStatus: {
		isConnecting: false,
		errorMessage: ''
	}
};

const validationReducer = (storeState = initialState, action) => {
	var verifyState = action.res.state;
	switch (verifyState) {
		case 'invalid':
			return {
				...storeState,
				hashedKey: action.res.hashedKey,
				verifyState,
				state: SSH_STATES.INVALID_KEY
			};
		case 'valid':
			return {
				...storeState,
				hashedKey: action.res.hashedKey,
				verifyState,
				state: SSH_STATES.VALID_KEY
			};
		case 'unregistered':
			return {
				...storeState,
				hashedKey: action.res.hashedKey,
				verifyState,
				state: SSH_STATES.VERIFYING
			};
		default:
			return storeState;
	}
};

function conectionFinished(state, msg = '') {
	return {
		...state,
		isConnecting: false,
		errorMessage: msg
	};
}


const sshReducerLoading = (state, action) => {
	switch (action.type) {
		case sshConstants.SERVER_SELECTED:
			return {
				...state,
				isConnecting: true,
				errorMessage : ""
			};
		case sshConstants.SSH_VERIFY_CONNECTION_FULFILLED:
			return state;
		case sshConstants.SSH_VERIFY_CONNECTION_REJECTED:
			return conectionFinished(state, 'Unable to connect, Is your server running?');
		case sshConstants.SSH_CONNECT_REJECTED:
			return conectionFinished(state, 'Invalid credentials');
		case sshConstants.SSH_CONNECT_FULFILLED:
			return conectionFinished(state, '');
		default:
			return state;
	}
};

const sshReducer = (storeStatei = initialState, action) => {

	var storeState = {
		...storeStatei,
		connectionStatus : sshReducerLoading(storeStatei.connectionStatus, action)
	};

	switch (action.type) {
		case sshConstants.SSH_VERIFY_CONNECTION_FULFILLED:
			return validationReducer(storeState, action);
		case sshConstants.SSH_VERIFY_CONNECTION_REJECTED:
			return {
				...storeState,
				verifyState: '',
				state: SSH_STATES.LOGGED_OUT
			};
		case sshConstants.SSH_CONNECT_REJECTED:
			return {
				...storeState,
				verifyState: '',
				state: SSH_STATES.LOGGED_OUT
			};
		case sshConstants.SSH_CONNECT_FULFILLED:
			return {
				...storeState,
				isConnected: action.isConnected,
				state: SSH_STATES.CONNECTED_NO_SESSION
			};
        case sshConstants.DISCONNECT:
            return {
                ...storeState,
                ...initialState,
                state: SSH_STATES.LOGGED_OUT,
            };
		case sshConstants.SERVER_SELECTED:
			return {
				...storeState,
				server: action.server,
			};
		case sshConstants.SSH_ADD_HOST_FULFILLED:
			return {
				...storeState,
				//server: action.server,
				state: SSH_STATES.VALID_KEY
			};
		case sshConstants.SSH_SESSION_SELECT:
			return {
				...storeState,
				session: action.session,
				state: SSH_STATES.CONNECTED_WITH_SESSION
			};
        case sshConstants.SSH_SESSION_SELECT_FULFILLED:
            return {
                ...storeState,
                session: action.session,
                state: SSH_STATES.CONNECTED_WITH_SESSION
            };
		case sshConstants.SSH_GET_SESSIONS_FULFILLED:
			return {
				...storeState,
				sessions: [...action.sessions]
			};
		case sshConstants.SSH_DELETE_SESSION_FULFILLED:
			var sessions = [...action.sessions];
			return {
				...storeState,
				sessions,
				state: sessions.length <= 0 ? SSH_STATES.LOGGED_OUT : storeState.state
			};
		case sshConstants.SSH_CHANGE_NAME_FULFILLED:
			var session: SessionModel = action.session;
			return {
				...storeState,
				session,
				sessions: storeState.sessions.map((s: SessionModel) => {
					if (s.ID === session.ID)
						return { ...session };
					return s;
				})
			};
		default:
            console.log("DEFAULT");
			return storeState;
	}
};


const requestReducer = (storeState = initialState, action) => {
	var state = sshReducer(storeState, action);
	if (action.type.includes('REQUEST'))
		return {
			...state,
			waiting: true
		};
	else {
		return {
			...state,
			waiting: false
		};
	}
};

export default sshReducer;
