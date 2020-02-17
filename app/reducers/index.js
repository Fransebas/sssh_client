// @flow
import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import commands from './CommandsReducer';
import man from '../Services/Man';
import Files from '../Services/SFTP';
import LocalFiles from '../Services/LocalFiles';
import terminal from '../Services/Terminal';
import recentCommands from '../Services/History';
import ssh from '../Services/SSH';
import localStorage from '../Services/LocalStorage';
import globalVariables from '../Services/GlobalVariables';
import commandList from '../Services/CommandList';
import textEditor from '../Services/TextEditor';
import { API, globalAPI } from '../NonReduxServices/API/API';
import { CModule } from '../Services/types';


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
	const services : CModule[] = [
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



	services.forEach((module : CModule) => {
		//var moduleInstance : CModule = new module();
		var moduleInstance = module;
		globalAPI.addModule(moduleInstance);
		reducers[moduleInstance.getName()] = (state, action) => moduleInstance.reduce(state, action);
		initialState[moduleInstance.getName()] = {...moduleInstance.getInitialState()};
		moduleInstance.init(new API(moduleInstance.getName()));
		//service["API"] = new API(service.getName());
	});
	return (state, action) => {
		return combineReducers<{}, *>(reducers)(generalReducer(state, action, {...initialState}), action);
	};
}
