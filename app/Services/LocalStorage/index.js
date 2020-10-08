import { initialState, localStorageReducer } from './local-storage.reducer';
import { localStorageConstants } from './local-storage.constants';
import { localStorageActions } from './local-storage.actions';
import type { Service } from '../types';
import { CModule } from '../types';
import RecentCommandsMenu from '../History/Components/RecentCommandMenu';


const localStorage: Service = {
	name: 'localStorage',
	reducer: localStorageReducer,
	constants: localStorageConstants,
	actions: localStorageActions,
	initialState: initialState
};

//export default localStorage;


export class LocalStorage extends CModule {
	name = 'localStorage';


	getName(): string {
		return this.name;
	}

	rootComponent() : Element {
		return ""
	}

	reduce(state: any, action: any): any {
		return localStorageReducer(state, action);
	}

	constants = localStorageConstants;

	getInitialState(): any {
		return initialState;
	}

	dispatchActions() {
		return localStorageActions;
	}
}


export default new LocalStorage();
