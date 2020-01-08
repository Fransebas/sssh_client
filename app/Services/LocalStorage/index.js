import { initialState, localStorageReducer } from './local-storage.reducer';
import { localStorageConstants } from './local-storage.constants';
import { localStorageActions } from './local-storage.actions';
import type { Service } from '../types';

const localStorage : Service = {
	name: 'localStorage',
	reducer: localStorageReducer,
	constants: localStorageConstants,
	actions: localStorageActions,
	initialState : initialState
};

export default localStorage;
