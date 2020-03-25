import { recentCommandsConstants } from './recent-commands.constants';


export const initialState = {
	commands: [],
	localCommands : []
};

const localCommandChange = (state, action) => {
	return {
		...state,
		localCommands: [...action.localCommands]
	};
};


const recentCommandReducer = (state = initialState, action) => {
	switch (action.type) {
		case recentCommandsConstants.RC_RECEIVING_COMMANDS_FULFILLED:
			return {
				...state,
				commands: state.commands.concat(action.commands)
			};
		case recentCommandsConstants.RC_GET_LOCAL_COMMAND_FULFILLED:
			return localCommandChange(state, action);
		case recentCommandsConstants.RC_DELETE_LOCAL_COMMAND_FULFILLED:
			return localCommandChange(state, action);
		case recentCommandsConstants.RC_SAVE_LOCAL_COMMAND_FULFILLED:
			return localCommandChange(state, action);
		default:
			return state;
	}
};

export default recentCommandReducer;
