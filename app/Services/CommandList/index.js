import type { Service } from '../types';
import commandListReducer, { initialState } from './CommandsList.reducer';
import { commandListActions, commandsListConstants } from './CommandList.service';
import { CModule } from '../types';
import CommandListMenu from './Components/CommandListMenu.component';
import {Provider} from 'react-redux';
import React from 'react';
import { createStore } from '../service.store';


export const commandList: Service = {
	name: 'commandsList',
	reducer: commandListReducer,
	constants: commandsListConstants,
	actions: commandListActions,
	initialState: initialState
};

//export default commandList;

export class CommandList extends CModule {
	name = 'commandsList';

	getName() : string {
		return this.name;
	}

	getTitle(){
		return "Commands List";
	}

	reduce(state :any, action : any) : any {
		throw "Noooo";
		return commandListReducer(state, action);
	}

	reduce2(state :any, action : any) : any {
		return commandListReducer(state, action);
	}

	constants = commandsListConstants;

	getInitialState() : any {
		return initialState;
	}

	rootComponent() : Element {
		let store = createStore(this.reduce2);
		return () => (
			<Provider store={store}>
				<CommandListMenu />
			</Provider>
		);
	}

	dispatchActions() {
		return commandListActions;
	}

	messageReceived(action : string, value : any, dispatch){
		console.log("No current action is public");
	}
}

export default new CommandList();
