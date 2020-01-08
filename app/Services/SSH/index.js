import sshReducer from './ssh.reducer';
import { initialState } from './ssh.reducer';
import { sshConstants } from './ssh.constants';
import { sshActions } from './ssh.actions';
import type { Service } from '../types';

export const ssh : Service = {
	name: 'ssh',
	reducer: sshReducer,
	constants: sshConstants,
	actions: sshActions,
	initialState : initialState
};

export default ssh;
