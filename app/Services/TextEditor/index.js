import { textEditorActions } from './textEditor.actions';
import { textEditorConstants } from './textEditor.constants';
import textEditorReducer, { initialState } from './textEditor.reducer';

const textEditor = {
	name: 'textEditor',
	reducer: textEditorReducer,
	constants: textEditorConstants,
	actions: textEditorActions,
	initialState: initialState
};

export default textEditor;
