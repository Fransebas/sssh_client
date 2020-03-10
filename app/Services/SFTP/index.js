import filesReducer, {initialState} from './SFTP.reducer';
import { filesConstants } from './SFTP.constants';
import { filesActions } from './SFTP.actions';
import { CModule } from '../types';

const service = {
	name: 'files',
	reducer: filesReducer,
	constants: filesConstants,
	actions: filesActions,
	initialState: initialState
};

//export default service;

export class Files extends CModule {
	name = 'files';

	getName() : string {
		return this.name;
	}

	reduce(state :any, action : any) : any {
		return filesReducer(state, action);
	}

	constants = filesConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return filesActions;
	}
}

export default new Files();
