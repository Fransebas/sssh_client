import terminalReducer, {initialState} from './terminal.reducer';
import { terminalConstants } from './terminal.constants';
import { terminalActions } from './terminal.actions';

const terminal = {
	name: 'terminal',
	reducer: terminalReducer,
	constants: terminalConstants,
	actions: terminalActions,
	initialState: initialState
};

export default terminal;
