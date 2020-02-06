import recentCommandReducer, {initialState} from './recent-commands.reducer';
import { recentCommandsConstants } from './recent-commands.constants';
import { recentCommandsActions } from './recent-commands.actions';
import type { Service } from '../types';


export const recentCommands : Service = {
	name: 'recentCommands',
	reducer: recentCommandReducer,
	constants: recentCommandsConstants,
	actions: recentCommandsActions,
	initialState: initialState,
	API : null
};

export default recentCommands;
