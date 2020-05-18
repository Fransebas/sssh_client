import globalVariablesReducer, { initialState } from './global-variables.reducer';
import { globalVariablesConstants } from './global-variables.constants';
import { globalVariablesActions } from './global-variables.actions';
import { CModule } from '../types';

import { GlobalVariables as GlobalVariablesComponent } from "./components/GlobalVariables"

export const globalVariables = {
	name: 'globalVariables',
	reducer: globalVariablesReducer,
	constants: globalVariablesConstants,
	actions: globalVariablesActions,
	initialState: initialState
};

//export default globalVariables;

export class GlobalVariables extends CModule {
	name = 'globalVariables';

	getName(): string {
		return this.name;
	}

	getTitle(){
		return "Global Variables";
	}

	rootComponent() : Element {
		return GlobalVariablesComponent;
	}

	reduce(state: any, action: any): any {
		return globalVariablesReducer(state, action);
	}

	constants = globalVariablesConstants;

	getInitialState(): any {
		return initialState;
	}


	dispatchActions() {
		return globalVariablesActions;
	}
}


export default new GlobalVariables();
