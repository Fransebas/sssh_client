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


type ModulesType = {  [name : string] : CModule }
type globalAPIType = { Modules : ModulesType }

export var globalAPI : globalAPIType = {
	Modules : {}
};

