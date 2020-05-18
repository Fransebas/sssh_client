import filesReducer, {initialState} from './SFTP.reducer';
import { filesConstants } from './SFTP.constants';
import { filesActions } from './SFTP.actions';
import { CModule } from '../types';
import { Element } from 'react';
import ProcessStatusC from '../ProcessStatus/Components/ProcessStatus.component';

import FilesComponent from "./Components/Files/Files";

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

	getTitle() : string {
		return "Files";
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		return FilesComponent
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
