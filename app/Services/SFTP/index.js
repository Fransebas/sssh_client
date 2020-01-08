import filesReducer, {initialState} from './SFTP.reducer';
import { filesConstants } from './SFTP.constants';
import { filesActions } from './SFTP.actions';

const service = {
	name: 'files',
	reducer: filesReducer,
	constants: filesConstants,
	actions: filesActions,
	initialState: initialState
};

export default service;
