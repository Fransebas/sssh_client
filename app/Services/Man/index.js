import { Service } from '../types';
import manReducer, {initialState}  from './Man.reducer';
import { manActions, manConstants } from './Man.service';

const man: Service = {
	name: 'man'	,
	reducer : manReducer,
	constants : manConstants,
	actions : manActions,
	initialState : initialState,
};

export default man;
