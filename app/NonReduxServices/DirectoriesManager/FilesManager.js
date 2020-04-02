import * as fs from 'fs';
const app = require('electron').remote.app;
var paths = require('path');
export class FilesManager {

	configFolder(path : string){
		var r = app.getPath("userData");
		console.log("file path", r);
		return paths.join(r , path);
	}

	variableFolder(path : string){
		var r = app.getPath("userData");
		console.log("file path", r);
		return paths.join(r , path);
	}
}
