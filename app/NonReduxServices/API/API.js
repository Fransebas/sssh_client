import { FilesManager } from '../DirectoriesManager/FilesManager';


export class API {

	serviceName:string;

	constructor(serviceName){
		this.serviceName = serviceName;
	}

	getFileManager() : FilesManager {
		return new FilesManager();
	}
}
