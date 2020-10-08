import recentCommandReducer, {initialState} from './recent-commands.reducer';
import { recentCommandsConstants } from './recent-commands.constants';
import { recentCommandsActions } from './recent-commands.actions';
import { CModule } from '../types';
import RecentCommandsMenu from './Components/RecentCommandMenu';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import React from 'react';


//export default recentCommands;

export class RecentCommands extends CModule {
	name = 'recentCommands';

	foreignModuleConstants = {
		MAN : {
			FETCH_MANUAL : "FETCH_MANUAL"
		}
	};

	getTitle(){
		return "History"
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<RecentCommandsMenu />
			</Provider>
		);
	}

	reduce(state :any, action : any) : any {
		return recentCommandReducer(state, action);
	}

	constants = recentCommandsConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return recentCommandsActions;
	}
}

export default new RecentCommands();
