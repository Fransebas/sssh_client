import { FilesManager } from '../DirectoriesManager/FilesManager';
import { flexLayoutSingleton } from '../FlexLayout/FlexLayoutSingleton';


export class API {

	serviceName:string;
	createSSSHAction;
	sshClient;
	modules = {};

	constructor(createSSSHAction, sshClient){
		//this.serviceName = serviceName;
		this.createSSSHAction = createSSSHAction;
		this.sshClient = sshClient;

	}

	init(){
        flexLayoutSingleton.init(this.modules);
    }

	getFileManager() : FilesManager {
		return new FilesManager();
	}

	addModule(module){
		this.modules[module.getName()] = module;
	}

	sendMessage(action : string, value : any){
		for (var key in this.modules){
			let module = this.modules[key];
			module.messageReceived(action, value);
		}
	}

	addComponent(componentName : string, title : string, canClose : boolean = false){
		flexLayoutSingleton.addTab(componentName, title, canClose);
	}

	/** Analogous to bash run command, of course here most likely the module has a graphic interface
	 * and it's not just a command  **/
	run(moduleName : string, args){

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
