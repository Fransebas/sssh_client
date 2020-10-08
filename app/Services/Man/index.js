import { CModule, Service } from '../types';
import manReducer, { initialState } from './Man.reducer';
import { manActions, manConstants, manService } from './Man.service';
import { createStandardAction, sshClient } from '../utils';
import { Constants } from '../../reducers/Utils';
import { Element } from 'react';

import ManComponent from "./Components/Man";
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import { FileSelector } from '../LocalFiles/Components/FileSelector';
import React from 'react';

const man: Service = {
	name: 'man',
	reducer: manReducer,
	constants: manConstants,
	actions: manActions,
	initialState: initialState
};

//export default man;

export type FETCH_MANUAL_VALUE = string;
export type DISPLAY_VALUE = string;


export class Man extends CModule {

	static PUBLIC_INTERFACE = {
		FETCH_MANUAL: 'FETCH_MANUAL',
		DISPLAY: 'DISPLAY'
	};

	name = 'man';

	getTitle() {
		return "Manuals"
	}

	getName(): string {
		return this.name;
	}

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<ManComponent />
			</Provider>
		);
	}

	reduce(state: any, action: any): any {
		return manReducer(state, action);
	}

	static constants = {
		DISPLAY: 'DISPLAY',
		...Constants('MAN', [
			'GET_PAGE'
		])
	};

	getInitialState(): any {
		return initialState;
	}


	messageReceived(action: string, value: any, dispatch) {
		switch (action) {
			case Man.PUBLIC_INTERFACE.FETCH_MANUAL:
				dispatch(this.dispatchActions().getManPage(value));
				break;
			case Man.PUBLIC_INTERFACE.DISPLAY:
				dispatch(this.dispatchActions().display(value));
				break;
		}
	}

	async getManPage(cmnd: string) {
		return await sshClient.sendRequest('man', cmnd);
	}

	dispatchActions() {
		return {
			getManPage: createStandardAction(this.getManPage, Man.constants, 'MAN_GET_PAGE', 'manpage'),
			display: (manpage: string) => {
				return {
					manpage,
					type: Man.constants.DISPLAY
				};
			}
		};
	}
}

export default new Man();
