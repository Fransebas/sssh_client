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
import { API } from '../NonReduxServices/API/API';


/**
 * This reducer makes the state returns to the default values
 * */
function generalReducer(state, action, initialState) {

	switch (action.type) {
		case 'DISCONNECT':
			return {...initialState, disconnect : {
					disconnect : true
				}};
		case 'SSH_CONNECT_SUCCESS':
			return {...state, disconnect : {
					disconnect : false
				}};
		default:
			return state;
	}

}

function disconnect(state = { disconnect : true } , action) {
	return state
}

export default function createRootReducer(history: History) {
	const reducers = {
		router: connectRouter(history),
		commands,
		disconnect : disconnect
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
		textEditor,

	];
	services.forEach((service : Service) => {
		reducers[service.name] = service.reducer;
		initialState[service.name] = {...service.initialState};
		service["API"] = new API(service.name);
	});

	console.log("initialState", initialState);

	return (state, action) => {
		return combineReducers<{}, *>(reducers)(generalReducer(state, action, {...initialState}), action);
	};
}
