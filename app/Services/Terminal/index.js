import terminalReducer, {initialState} from './terminal.reducer';
import { terminalConstants } from './terminal.constants';
import { CModule } from '../types';
import { createSSSHAction, sshClient } from '../utils';

import { Element } from 'react';
import XTerm from './Components/XTerm';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import React from 'react';


export class Terminal extends CModule {
	name = 'terminal';

	static PUBLIC_INTERFACE = {
		PWD: 'PWD',
	};

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<XTerm />
			</Provider>
		);
	}

	getName() : string {
		return this.name;
	}

	getTitle(){
		return "Terminal";
	}

	reduce(state :any, action : any) : any {
		return terminalReducer(state, action);
	}

	constants = terminalConstants;

	getInitialState() : any {
		return initialState;
	}

	gettingPWD(pwd : string){
		return pwd
	}

	apiReduce(state, action) : any {
		switch (action.type) {
			case terminalConstants.PWD_PROCESSED:
				return {
					...state,
					pwd: action.pwd
				};
			default:
				return state
		}
	}
//
	dispatchActions() {
		return {
			gettingPWD: (f) => createSSSHAction(f, 'terminal.pwd', sshClient, terminalConstants, 'TERM_RECEIVING_PWD', 'pwd'),
			processPWD: (pwd) => {
				return { type: terminalConstants.PWD_PROCESSED, pwd };
			},
			write: (command) => {
				return { type: terminalConstants.NEW_COMMAND, command };
			},
			erase: () => {
				return { type: terminalConstants.ERASE_COMMAND };
			},
			resize: () => {
				return { type: terminalConstants.RESIZE };
			}
		};
	}
}

export default new Terminal();
