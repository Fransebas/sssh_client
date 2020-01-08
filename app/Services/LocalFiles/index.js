import localFilesReducer, {initialState} from './LocalFiles.reducer';
import { localFileConstants } from './LocalFiles.constants';
import { localFilesActions } from './LocalFiles.actions';


const service = {
	name: 'localFiles',
	reducer: localFilesReducer,
	constants: localFileConstants,
	actions: localFilesActions,
	initialState: initialState
};

export default service;
