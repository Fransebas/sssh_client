import localFilesReducer, {initialState} from './LocalFiles.reducer';
import { localFileConstants } from './LocalFiles.constants';
import { localFilesActions } from './LocalFiles.actions';
import { CModule } from '../types';
import recentCommandReducer from '../History/recent-commands.reducer';
import { recentCommandsConstants } from '../History/recent-commands.constants';
import { recentCommandsActions } from '../History/recent-commands.actions';


const service = {
	name: 'localFiles',
	reducer: localFilesReducer,
	constants: localFileConstants,
	actions: localFilesActions,
	initialState: initialState
};

//export default service;

export class LocalFiles extends CModule {
	name: 'localFiles';

	getName() : string {
		return this.name;
	}

	reduce(state :any, action : any) : any {
		return localFilesReducer(state, action);
	}

	constants = localFileConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return localFilesActions;
	}
}

export default LocalFiles;
