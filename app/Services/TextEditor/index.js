import { textEditorActions } from './textEditor.actions';
import { textEditorConstants } from './textEditor.constants';

const service = {
	name: 'textEditor',
	reducer: null,
	constants: textEditorConstants,
	actions: textEditorActions,
	initialState: initialState
};

export default service;
