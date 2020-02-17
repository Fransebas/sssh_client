import recentCommandReducer, {initialState} from './recent-commands.reducer';
import { recentCommandsConstants } from './recent-commands.constants';
import { recentCommandsActions } from './recent-commands.actions';
import type { Service } from '../types';
import { CModule } from '../types';


export const recentCommands : Service = {
	name: 'recentCommands',
	reducer: recentCommandReducer,
	constants: recentCommandsConstants,
	actions: recentCommandsActions,
	initialState: initialState,
	API : null
};

//export default recentCommands;

export class RecentCommands extends CModule {
	name = 'recentCommands';

	foreignModuleConstants = {
		MAN : {
			FETCH_MANUAL : "FETCH_MANUAL"
		}
	};

	getName() : string {
		return this.name;
	}

	reduce(state :any, action : any) : any {
		return recentCommandReducer(state, action);
	}

	constants = recentCommandsConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return recentCommandsActions;
	}
}

export default new RecentCommands();
