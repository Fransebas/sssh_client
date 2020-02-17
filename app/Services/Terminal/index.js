import terminalReducer, {initialState} from './terminal.reducer';
import { terminalConstants } from './terminal.constants';
import { terminalActions } from './terminal.actions';
import { CModule } from '../types';

const terminal = {
	name: 'terminal',
	reducer: terminalReducer,
	constants: terminalConstants,
	actions: terminalActions,
	initialState: initialState
};

//export default terminal;


export class Terminal extends CModule {
	name = 'terminal';

	getName() : string {
		return this.name;
	}

	reduce(state :any, action : any) : any {
		return terminalReducer(state, action);
	}

	constants = terminalConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return terminalActions;
	}
}

export default new Terminal();
