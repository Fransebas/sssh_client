import filesReducer, {initialState} from './SFTP.reducer';
import { filesConstants } from './SFTP.constants';
import { filesActions } from './SFTP.actions';
import { CModule } from '../types';
import { Element } from 'react';
import ProcessStatusC from '../ProcessStatus/Components/ProcessStatus.component';

import FilesComponent from "./Components/Files/Files";
import { createStandardAction } from '../utils';
import { filesService } from './SFTP.service';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import React from 'react';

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
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<FilesComponent />
			</Provider>
		);
	}

	reduce(state :any, action : any) : any {
		return filesReducer(state, action);
	}

	constants = filesConstants;

	getInitialState() : any {
		return initialState;
	}

	async openFile(fileText){
		this.API.sendMessage("OPEN_NEW", fileText);
	}

	dispatchActions() {
		return {
			openFile: createStandardAction((fileText) => this.openFile(fileText), filesConstants, 'FILES_OPEN', 'null'),
			getFiles: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_INFO', 'newFiles'),
			getRawFiles: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS', 'newFiles'),
			getPrevRoot: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_PREV', 'newFiles'),
			getNextRoot: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_NEXT', 'newFiles'),
			getFileInfo: createStandardAction(filesService.getFileInfo, filesConstants, 'FILES_INFO', 'info'),
			scpDownload: createStandardAction(filesService.scpDownload, filesConstants, 'FILES_DOWNLOAD', 'upload'),
			scpUpload: createStandardAction(filesService.scpUpload, filesConstants, 'FILES_UPLOAD', 'download')
		};
	}
}

export default new Files();
