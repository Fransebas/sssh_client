import type { Service } from '../types';
import commandListReducer, { initialState } from './CommandsList.reducer';
import { commandListActions, commandsListConstants } from './CommandList.service';

export const commandList: Service = {
	name: 'commandsList',
	reducer: commandListReducer,
	constants: commandsListConstants,
	actions: commandListActions,
	initialState: initialState
};

export default commandList;
