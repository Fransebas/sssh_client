import { textEditorActions } from './textEditor.actions';
import { textEditorCommandsConstants } from './textEditor.constants';

const service = {
	name: 'textEditor',
	reducer: null,
	constants: textEditorCommandsConstants,
	actions: textEditorActions,
	initialState: initialState
};

export default service;
