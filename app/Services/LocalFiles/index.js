import localFilesReducer, {initialState} from './LocalFiles.reducer';
import { localFileConstants } from './LocalFiles.constants';
import { localFilesActions } from './LocalFiles.actions';
import { CModule } from '../types';
import { FileSelector } from './Components/FileSelector';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import RecentCommandsMenu from '../History/Components/RecentCommandMenu';
import React from 'react';


const service = {
	name: 'localFiles',
	reducer: localFilesReducer,
	constants: localFileConstants,
	actions: localFilesActions,
	initialState: initialState
};

//export default service;

export class LocalFiles extends CModule {
	name = 'localFiles';

	getTitle(){
		return "Local Files"
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<FileSelector />
			</Provider>
		);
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

export default new LocalFiles();
