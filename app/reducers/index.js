// @flow
import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import tail from '../Services/Tail';


import { API as API2 } from '../NonReduxServices/API/API';
import { CModule } from '../Services/types';
import { createSSSHAction, sshClient } from '../Services/utils';

/**
 *  Modules
 * */
import plugins, { Plugins } from '../Services/Plugins';
import globalVariables, { GlobalVariables } from '../Services/GlobalVariables';
import localStorage, { LocalStorage } from '../Services/LocalStorage';
import ssh, { SSHModule } from '../Services/SSH';
import recentCommands, { RecentCommands } from '../Services/History';
import terminal, { Terminal } from '../Services/Terminal';
import localFiles, { LocalFiles } from '../Services/LocalFiles';
import files, { Files } from '../Services/SFTP';
import man, { Man } from '../Services/Man';
import commandList, { CommandList } from '../Services/CommandList';
import textEditor, { TextEditor } from '../Services/TextEditor';
import processStatus, { ProcessStatus } from '../Services/ProcessStatus';

/**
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
import { modulesSingleton } from '../NonReduxServices/Modules/Modules';


var Components = [{ Layout }, { InputManager }, { CommandLine }, { HistoryController }, { FastList },
	{ CTab }, { Selector }, { Subtitle }, { TextArea }, { Loading }, { LinearLoading }, { FramedDiv }, { Tabs },
	{ CIconButton }, { ErrorText }, { Title }, { SelectableItem }, { Text }, { Input }, { ClickableDiv }, { CButton },
	{ HorizontalLayout }, { Layout2 }, { Modal }, { ButtonModal }, { Session }];

// end of imports for plugins

function disconnect(state = { disconnect: true }, action) {
	return state;
}

export default function createRootReducer(history: History) {
	const reducers = {
		router: connectRouter(history),
		disconnect: disconnect,
		ssh : ssh.reduce,
		localStorage : localStorage.reduce,
		modules : (state = {}, action) => state,
        plugins : plugins.reduce
	};
	const services: CModule[] = [
		plugins,
		globalVariables,
		localStorage,
		ssh,
		recentCommands,
		terminal,
		localFiles,
		files,
		man,
		commandList,
		textEditor,
		processStatus,
	];

	modulesSingleton.moduleClases = {
		[Plugins.name] : Plugins,
		[GlobalVariables.name] : GlobalVariables,
		[LocalStorage.name] : LocalStorage,
		[SSHModule.name] : SSHModule,
		[RecentCommands.name] : RecentCommands,
		[Terminal.name] : Terminal,
		[LocalFiles.name] : LocalFiles,
		[Files.name] : Files,
		[Man.name] : Man,
		[CommandList.name] : CommandList,
		[TextEditor.name] : TextEditor,
		[ProcessStatus.name] : ProcessStatus,
	};


	var api = new API2( createSSSHAction, sshClient);
	Components.forEach(c => {
		api.components = {
			...api.components,
			...c
		}
	});



	modulesSingleton.init(api);

	services.forEach((module: CModule) => {
		api.addModule(module);
		modulesSingleton.initModule2(module, reducers);
	});

    api.init();

	return (state, action) => {
		return combineReducers<{}, *>(reducers)(state, action);
	};
}
