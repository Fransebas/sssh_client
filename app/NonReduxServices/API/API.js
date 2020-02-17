import { FilesManager } from '../DirectoriesManager/FilesManager';
import { CModule } from '../../Services/types';


export class API {

	serviceName:string;

	constructor(serviceName){
		this.serviceName = serviceName;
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
