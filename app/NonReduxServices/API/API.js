import { FilesManager } from '../DirectoriesManager/FilesManager';
import { CModule } from '../../Services/types';


export class API {

	serviceName:string;
	createSSSHAction;
	sshClient;
	components = {};

	constructor(createSSSHAction, sshClient){
		//this.serviceName = serviceName;
		this.createSSSHAction = createSSSHAction;
		this.sshClient = sshClient;

	}

	getFileManager() : FilesManager {
		return new FilesManager();
	}
}


class GlobalAPI {
	Modules : {  [name : string] : CModule } = {};

	addModule(module : CModule){
		this.Modules[module.getName()] = module;
	}

	sendMessage(action : string, value : any, dispatch){
		for (var key in this.Modules){
			var module = this.Modules[key];
			module.messageReceived(action, value, dispatch);
		}
	}
}

export var globalAPI = new GlobalAPI();
