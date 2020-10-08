import { textEditorActions } from './textEditor.actions';
import { textEditorConstants } from './textEditor.constants';
import textEditorReducer, { initialState } from './textEditor.reducer';
import { CModule } from '../types';
import terminalReducer from '../Terminal/terminal.reducer';
import { terminalConstants } from '../Terminal/terminal.constants';
import { terminalActions } from '../Terminal/terminal.actions';
import { Element } from 'react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import React from 'react'


import TextEditorComponent from './Components/TextEditor';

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
		MAN: {
			FETCH_MANUAL: 'FETCH_MANUAL',
			DISPLAY: 'DISPLAY'
		}
	};

	static PUBLIC_INTERFACE = {
		OPEN_NEW: 'OPEN_NEW',
	};

	getTitle() {
		return 'Text Editor';
	}

	getName(): string {
		return this.name;
	}

	rootComponent(): Element {
		let store = createStore(this.reduce2);
		return () => (
			<Provider store={store}>
				<TextEditorComponent />
			</Provider>
		);
	}

	reduce(state: any, action: any): any {
		return textEditorReducer(state, action);
	}

	reduce2(state: any, action: any): any {
		console.log("Text editor reduce", {state, action});
		return textEditorReducer(state, action);
	}


	messageReceived(action : string, value : any){
		switch (action) {
			case TextEditor.PUBLIC_INTERFACE.OPEN_NEW:
				this.API.addComponent(this.getName(), this.getName(), true);
				break;
			default:
				break
		}
	}

	constants = textEditorConstants;

	getInitialState(): any {
		return initialState;
	}

	dispatchActions() {
		return textEditorActions;
	}
}

export default new TextEditor();


class StoreHandler {

}
