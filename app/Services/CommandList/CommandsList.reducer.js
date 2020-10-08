import {commandsListConstants} from './CommandList.service'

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

const commandListReducer = (state = initialState, action) => {
	console.log("List reducer", state);
    switch (action.type) {
        case commandsListConstants.CMND_LIST_GET_FULFILLED:
            return {
                ...state,
                commands: action.commands,
            };
	    case commandsListConstants.CMND_LIST_GET_LOCAL_COMMAND_FULFILLED:
	    	return localCommandChange(state,action);
	    case commandsListConstants.CMND_LIST_SAVE_LOCAL_COMMAND_FULFILLED:
		    return localCommandChange(state,action);
	    case commandsListConstants.CMND_LIST_DELETE_LOCAL_COMMAND_FULFILLED:
		    return localCommandChange(state,action);
        default:
            return state;
    }
};

export default commandListReducer
