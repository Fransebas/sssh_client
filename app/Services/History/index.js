import recentCommandReducer, {initialState} from './recent-commands.reducer';
import { recentCommandsConstants } from './recent-commands.constants';
import { recentCommandsActions } from './recent-commands.actions';

import { CModule } from '../types';

import RecentCommandsMenu from './Components/RecentCommandMenu';


//export default recentCommands;

export class RecentCommands extends CModule {
	name = 'recentCommands';

	foreignModuleConstants = {
		MAN : {
			FETCH_MANUAL : "FETCH_MANUAL"
		}
	};

	getTitle(){
		return "History"
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		return RecentCommandsMenu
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
