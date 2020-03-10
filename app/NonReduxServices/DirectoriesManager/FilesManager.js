import * as fs from 'fs';


function isMac() : boolean{
	return process.platform === "darwin";
}

const homedir = require('os').homedir();

export class FilesManager {

	configFolder(path : string){
		var dir;
		if (isMac()){
			dir = `${homedir}/Library/Application\ Support/sssh_client`;
		} else {
			dir = "/etc/ssh_client";
		}

		if (!fs.existsSync(dir)){
			fs.mkdirSync(dir);
		}
		if (path.length > 0 && path[0] !== "/")
			dir += "/" + path;
		else
			dir += path;
		return dir
	}

	variableFolder(path : string){
		var dir = "/var/ssh_client";

		if (isMac()){
			dir = `${homedir}/Library/Application\ Support/sssh_client/var`;
		} else {
			dir = "/var/ssh_client";
		}


		if (!fs.existsSync(dir)){
			fs.mkdirSync(dir);
		}
		if (path.length > 0 && path[0] !== "/")
			dir += "/" + path;
		else
			dir += path;
		return dir
	}
}
