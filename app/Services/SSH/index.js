import sshReducer from './ssh.reducer';
import { initialState } from './ssh.reducer';
import { sshConstants } from './ssh.constants';
import { sshActions } from './ssh.actions';
import type { Service } from '../types';
import { CModule } from '../types';

export const ssh : Service = {
	name: 'ssh',
	reducer: sshReducer,
	constants: sshConstants,
	actions: sshActions,
	initialState : initialState
};

//export default ssh;

export class SSHModule extends CModule {
	name = 'ssh';

	init(API){
		this.hasRootComponent = false;
	}

	getName() : string {
		return this.name;
	}

	reduce(state :any = initialState, action : any) : any {
		return sshReducer(state, action);
	}

	constants = sshConstants;

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return sshActions;
	}
}


export default new SSHModule();
