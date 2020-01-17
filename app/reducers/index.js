// @flow
import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import commands from './CommandsReducer';
import man from '../Services/Man';
import Files from '../Services/SFTP';
import LocalFiles from '../Services/LocalFiles';
import terminal from '../Services/Terminal';
import recentCommands from '../Services/RecentCommands';
import { ssh } from '../Services/SSH';
import localStorage from '../Services/LocalStorage';
import globalVariables from '../Services/GlobalVariables';
import type { Service } from '../Services/types';
import commandList from '../Services/CommandList';
import textEditor from '../Services/TextEditor';


function generalReducer(state, action, initialState) {
	switch (action.type) {
		case 'DISCONNECT':
			return {...initialState};
		default:
			return state;
	}

}

export default function createRootReducer(history: History) {
	const reducers = {
		router: connectRouter(history),
		commands,
	};
	const initialState = {};
	const services : Service[] = [
		globalVariables,
		localStorage,
		ssh,
		recentCommands,
		terminal,
		LocalFiles,
		Files,
		man,
		commandList,
		textEditor
	];
	services.forEach((service : Service) => {
		reducers[service.name] = service.reducer;
		initialState[service.name] = {...service.initialState};
	});

	console.log("initialState", initialState);

	return (state, action) => {
		return combineReducers<{}, *>(reducers)(generalReducer(state, action, {...initialState}), action);
	};
}
