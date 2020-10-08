import { CModule } from '../types';
import { IOChannelWrapper } from '../../NonReduxServices/SSH/SSSHClient';
import { Element } from 'react';

import TailComponent from './components/tail.component';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import FilesComponent from '../SFTP/Components/Files/Files';
import React from 'react';

export var Components = null;

export class Tail extends CModule {
	name = 'tail';

	createSSSHAction: () => void;

	sshClient;

	foreignModuleConstants = {};

	init(API) {
		const { createSSSHAction, sshClient } = API;
		this.createSSSHAction = createSSSHAction;
		this.sshClient = sshClient;
		Components = API.components;
	}

	getName(): string {
		return this.name;
	}

	getTitle(){
		return "Tailf"
	}

	reduce(state: any, action: any): any {
		switch (action.type) {
			case Tail.constants.TAIL_GET_FULFILLED:
				return {
					...state,
					loading: false,
					error: null
				};
			case Tail.constants.TAIL_GET_PENDING:
				return {
					...state,
					loading: true,
					error: null
				};
			case Tail.constants.TAIL_GET_REJECTED:
				return {
					...state,
					loading: false,
					error: 'Programmer need to handle error'
				};
			default:
				return state;
		}
	}

	static constants = {
		TAIL_FETCH_FILE: 'TAIL_FETCH_FILE',
		TAIL_CHANNEL_CLOSE: 'TAIL_CHANNEL_CLOSE',
		TAIL_GET_FULFILLED: 'TAIL_GET_FULFILLED',
		TAIL_GET_PENDING: 'TAIL_GET_PENDING',
		TAIL_GET_REJECTED: 'TAIL_GET_REJECTED',
		TAIL_GET: 'TAIL_GET'
	};

	getInitialState(): any {
		return {
			loading: false,
			path: '',
			error: null
		};
	}

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<TailComponent />
			</Provider>
		);
	}

	gettingFile(data) {
		return data;
	}

	dispatchActions() {
		return {
			openCommandChannel: (f) => this.createSSSHAction(f, 'exec.on', this.sshClient, Tail.constants, Tail.constants.TAIL_GET, 'null'),
			fetchFile: (channel: IOChannelWrapper, path: string) => {
				console.log('abbb');
				channel.write(`tail -f ${path}`);
				return {
					type: 'TAIL_FETCH_FILE'
				};
			},
			closeCommandChannel: {
				type: 'TAIL_FETCH_FILE'
			}
		};
	}


	messageReceived(action: string, value: any, dispatch) {
		console.log('No current action is public');
	}
}

export default new Tail();
