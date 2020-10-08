import type { Service } from '../types';
import commandListReducer, { initialState } from './CommandsList.reducer';
import { commandListActions, commandsListConstants } from './CommandList.service';
import { CModule } from '../types';

import CommandListMenu from './Components/CommandListMenu.component';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import React from 'react';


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

	foreignModuleConstants = {
		MAN : {
			FETCH_MANUAL : "FETCH_MANUAL"
		}
	};

	getName() : string {
		return this.name;
	}

	getTitle(){
		return "Commands List";
	}

	reduce(state :any, action : any) : any {
		throw "Noooo";
		console.log("Commands List Reduce", {state, action});
		return commandListReducer(state, action);
	}

	reduce2(state :any, action : any) : any {
		console.log("Commands List Reduce 222", {state, action});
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
