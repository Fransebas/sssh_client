import { terminalConstants } from './terminal.constants';


export const initialState = {
	command: null,
	resize: true,
	close: true
};


const terminalReducer = (state = initialState, action) => {
	switch (action.type) {
		case terminalConstants.TERM_RECEIVING_PWD_FULFILLED:
			return {
				...state,
				pwd: action.pwd
			};
		// //Change this to API.CONSTANTS.DISCONECT
		// case 'DISCONECT':
		// 	return {
		// 		...state,
		// 		command: action.command,
		// 		a: 'asdf'
		// 	};
		case terminalConstants.NEW_COMMAND:
			return {
				...state,
				command: action.command,

			};
		case terminalConstants.ERASE_COMMAND:
			return {
				...state,
				command: null
			};
		case terminalConstants.RESIZE:
			return {
				...state,
				resize: !state.resize
			};
		default:
			return state;
	}
};

export default terminalReducer;
