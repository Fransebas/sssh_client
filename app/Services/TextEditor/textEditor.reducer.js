import { textEditorConstants } from './textEditor.constants';


export const initialState = {
	prompt: ':',
	inputSuggest: '',
	state: 'cmnd',
	stdout: 'Hello',
	isCommandRunning: false,
	path : "",
	saveState: {
		path: null,
		res: null
	}
};

const regularReducer = (state, action) => {
	switch (action.type) {
		default:
			return state;
	}
};

const reducer = (state = initialState, action) => {
	if (action.isCommand) {
		return textEditorReducer(state, action);
	} else {
		return regularReducer(state, action);
	}
};

const textEditorReducer = (state, action) => {
	switch (state.state) {
		case COMMANDS_CONSTANTS.save:
			var auxState = saveReducer(state, action);
			if (!auxState.isCommandRunning) {
				return {
					...auxState,
					saveState: {
						path: null,
						res: null
					},
					state: 'cmnd'
				};
			}
		default:
			return {
				prompt: ':',
				inputSuggest: '',
				state: 'cmnd',
				stdout: `Command ${action.command} doesn't exist`
			};
	}
};

const saveCommand = (state, action) => {
	const { isCommandRunning, saveState} = state;
	var initialPath = state.path;
	const { path, res} = saveState;

	// This mean that the saveCommand is going to start running
	if (!isCommandRunning) {

		// this will print, and then there will be an input
		return {
			prompt: ':',
			stdout: `Path to write file (^C to cancel)`,
			inputSuggest: initialPath,
			isCommandRunning : true
		}
	}

	// after input
	if (!path){

		// Write
		return {
			prompt: 'Continue? (Y/N):',
			stdout: `Saving to file ${path}`,
			inputSuggest: "",
			saveState: {
				...saveState,
				path,
			}
		}
	}

	// reading res input
	if (!res){
		// Write
		return {
			prompt: 'Continue? (Y/N):',
			stdout: `Saving to file ${path}`,
			inputSuggest: "",
			saveState: {
				...saveState,
				path,
			}
		}
	} else if (!isStrYES(res) || !isStrNO(res)) { // if the res is not YES or NO

	}
};

function isStrYES(str) {
	return str.toUpperCase() === "Y" || str.toUpperCase() === "YES";
}

function isStrNO(str) {
	return str.toUpperCase() === "N" || str.toUpperCase() === "NO";
}

export default sshReducer;
