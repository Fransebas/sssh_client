import { textEditorConstants } from './textEditor.constants';


export const initialState = {
	prompt: ':',
	inputSuggest: '',
	state: 'cmnd',
	stdout: 'Hello',
	isCommandRunning: false,
	path : "",
};
const textEditorReducer = (state = initialState, action) => {
	switch (action.type) {
		case textEditorConstants.TEXT_EDITOR_OPEN_FULFILLED:
			return {
				...state,
				path: action.path
			};
		default:
			return state;
	}
};


export default textEditorReducer;
