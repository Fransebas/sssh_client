import { textEditorActions } from './textEditor.actions';
import { textEditorConstants } from './textEditor.constants';
import textEditorReducer, { initialState } from './textEditor.reducer';
import { CModule } from '../types';
import terminalReducer from '../Terminal/terminal.reducer';
import { terminalConstants } from '../Terminal/terminal.constants';
import { terminalActions } from '../Terminal/terminal.actions';
import { Element } from 'react';

import TextEditorComponent from "./Components/TextEditor";

const textEditor = {
	name: 'textEditor',
	reducer: textEditorReducer,
	constants: textEditorConstants,
	actions: textEditorActions,
	initialState: initialState
};

//export default textEditor;

export class TextEditor extends CModule {
	name = 'textEditor';

	foreignModuleConstants = {
		MAN : {
			FETCH_MANUAL : "FETCH_MANUAL",
			DISPLAY : "DISPLAY"
		}
	};

	getTitle(){
		return "Text Editor";
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		return TextEditorComponent
	}

	reduce(state :any, action : any) : any {
		return textEditorReducer(state, action);
	}

	constants = textEditorConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return textEditorActions;
	}
}

export default new TextEditor() ;
