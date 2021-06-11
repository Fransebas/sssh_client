import terminalReducer, {initialState} from './terminal.reducer';
import { terminalConstants } from './terminal.constants';
import { CModule } from '../types';
import { createSSSHAction, sshClient } from '../utils';

import { Element } from 'react';
import XTerm from './Components/XTerm';
import {Provider} from 'react-redux';
import React from 'react';
import { terminalActions } from './terminal.actions';
import { createStore } from '../service.store';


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

	dispatchActions() {
		return terminalActions;
	}
}

export default new Terminal();
