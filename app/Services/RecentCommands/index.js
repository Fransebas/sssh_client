import recentCommandReducer, {initialState} from './recent-commands.reducer';
import { recentCommandsConstants } from './recent-commands.constants';
import { recentCommandsActions } from './recent-commands.actions';


export const recentCommands = {
	name: 'recentCommands',
	reducer: recentCommandReducer,
	constants: recentCommandsConstants,
	actions: recentCommandsActions,
	initialState: initialState
};

export default recentCommands;
