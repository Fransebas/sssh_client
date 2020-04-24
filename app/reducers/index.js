// @flow
import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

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
import ProcessStatus from '../Services/ProcessStatus';
import tail from '../Services/Tail';
import plugins from '../Services/Plugins';

import { API as API2, globalAPI } from '../NonReduxServices/API/API';
import { CModule } from '../Services/types';
import { createSSSHAction, sshClient } from '../Services/utils';


/*
*  Imports for the plugins
* */

import Layout from '../components/BuildingBlocks/Layout/Layout.js';
import { InputManager } from '../components/BuildingBlocks/CommandLine/CommandLine.js';
import CommandLine from '../components/BuildingBlocks/CommandLine/CommandLine.js';
import { HistoryController } from '../components/BuildingBlocks/CommandLine/HistoryController.js';
import { FastList } from '../components/BuildingBlocks/AbstractionLayer/List.js';
import { CTab } from '../components/BuildingBlocks/Screen/Screen.js';
import { Selector } from '../components/BuildingBlocks/GUI/Selector.js';
import { Subtitle } from '../components/BuildingBlocks/GUI/Subtitle.js';
import { TextArea } from '../components/BuildingBlocks/GUI/TextArea.js';
import { Loading } from '../components/BuildingBlocks/GUI/Loading.js';
import { LinearLoading } from '../components/BuildingBlocks/GUI/Loading.js';
import { FramedDiv } from '../components/BuildingBlocks/GUI/FramedDiv.js';
import { Tabs } from '../components/BuildingBlocks/GUI/Tabs.js';
import { CIconButton } from '../components/BuildingBlocks/GUI/IconButton.js';
import { ErrorText } from '../components/BuildingBlocks/GUI/ErrorText.js';
import { Title } from '../components/BuildingBlocks/GUI/Title.js';
import { SelectableItem } from '../components/BuildingBlocks/GUI/SelectableItem.js';
import { Text } from '../components/BuildingBlocks/GUI/Text.js';
import { Input } from '../components/BuildingBlocks/GUI/Input.js';
import { ClickableDiv } from '../components/BuildingBlocks/GUI/ClickableDiv.js';
import { CButton } from '../components/BuildingBlocks/GUI/CButton/CButton.js';
import { HorizontalLayout } from '../components/BuildingBlocks/GUI/Layouts/Layouts.js';
import { Layout2 } from '../components/BuildingBlocks/GUI/Layouts/Layout2.js';
import Modal from '../components/BuildingBlocks/Modal/Modal.js';
import { ButtonModal } from '../components/BuildingBlocks/Modal/modal-variants.js';
import { Session } from '../components/BuildingBlocks/Session/Session.js';
import { pluginLoaderSingleton } from '../NonReduxServices/Plugins/Plugins';
import { goldenLayoutSingleton } from '../NonReduxServices/GoldenLayout/GoldenLayoutSingleton';



var Components = [{ Layout }, { InputManager }, { CommandLine }, { HistoryController }, { FastList },
	{ CTab }, { Selector }, { Subtitle }, { TextArea }, { Loading }, { LinearLoading }, { FramedDiv }, { Tabs },
	{ CIconButton }, { ErrorText }, { Title }, { SelectableItem }, { Text }, { Input }, { ClickableDiv }, { CButton },
	{ HorizontalLayout }, { Layout2 }, { Modal }, { ButtonModal }, { Session }];

// end of imports for plugins

/**
 * This reducer makes the state returns to the default values
 * */
function generalReducer(state, action, initialState) {
	switch (action.type) {
		case '@@INIT':
			return {
				...initialState, disconnect: {
					disconnect: true
				}
			};
		case 'DISCONNECT':
			return {
				...initialState, disconnect: {
					disconnect: true
				}
			};
		case 'SSH_CONNECT_SUCCESS':
			return {
				...state, disconnect: {
					disconnect: false
				}
			};
		default:
			return state;
	}

}

const API = (services: CModule[], initState) => (state = initState, action) => {
	const newState = state;
	services.forEach(service => {
		const publicState = newState[service.getName()];
		newState[service.getName()] = service.apiReduce(publicState, action);
	});
	return newState;
};

function disconnect(state = { disconnect: true }, action) {
	return state;
}

export default function createRootReducer(history: History) {
	const reducers = {
		router: connectRouter(history),
		disconnect: disconnect,

	};
	const initialState = {};
	const services: CModule[] = [
		plugins,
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
		ProcessStatus,
		tail
	];

	var initState = {};

	var api = new API2( createSSSHAction, sshClient);
	Components.forEach(c => {
		api.components = {
			...api.components,
			...c
		}
	});

	console.log("api.components",api.components);

	services.forEach((module: CModule) => {
		//var moduleInstance : CModule = new module();
		var moduleInstance = module;

		initialState[moduleInstance.getName()] = { ...moduleInstance.getInitialState() };

		reducers[moduleInstance.getName()] = (state = moduleInstance.getInitialState(), action) => moduleInstance.reduce(state, action);

		moduleInstance.init(api);
		initState[module.getName()] = {};

		try {
			goldenLayoutSingleton.registerComponent(moduleInstance.getName(), moduleInstance.rootComponent());
		} catch (e) {
			// The try and catch is needed if someone makes a bad plugin it will not crash everything
			console.log("e", e);
		}
		//service["API"] = new API(service.getName());
	});

	reducers["modules"] = (state, action) => pluginLoaderSingleton.pluginReducer(state, action);

	console.log('Initial state', initialState);

	reducers['API'] = API(services, initState);
	return (state = initialState, action) => {
		return combineReducers<{}, *>(reducers)(generalReducer(state, action, { ...initialState }), action);
	};
}
