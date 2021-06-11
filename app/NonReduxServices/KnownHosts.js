import { FilesManager } from './DirectoriesManager/FilesManager';
import { exec } from './Exec';

var temp = require("temp").track();
const process = require('process');
const fs = require('fs');

var child_process = require('child_process');
const execSync = child_process.execSync;


export class HostKey {
	host: string; // ip or url of the host
	keyType: string;
	hashAlgo: string;
	hash: string;

	static fromString(hostStr: string) {
		var parts = hostStr.split(' ');
		var hostKey = new HostKey();
		hostKey.host = parts[0];
		hostKey.keyType = parts[1];
		hostKey.hashAlgo = parts[2].split(':')[0];
		hostKey.hash = parts[2].split(':')[1];
		return hostKey;
	}

}



// This sounds dirty and illegal
function touchFile(path){
	if (process.platform === "win32"){
		execSync(`type nul >> "${path}"`, { encoding: 'utf-8' });
	} else
	{
		execSync(`touch "${path}"`, { encoding: 'utf-8' });
	}
}


export class KnownHosts {

	hostsFile: string;

	constructor() {
		this.hostsFile = new FilesManager().configFolder('known_hosts');
		touchFile(this.hostsFile)
	}

	getKnownHostFile(){
		return this.hostsFile;
	}

	async _getHotKeys(host: string): HostKey[] {
		const output = await exec(`ssh-keygen -q -l -f "${this.hostsFile}" -F ${host}`, { encoding: 'utf-8' });  // the default is 'buffer'
		if (output === '')
			return [];
		var lines: string[] = output.split('\n');
		lines = lines.filter((val) => val !== "");
		return lines.map(line => HostKey.fromString(line) );
	}

    async getPublicKeysFromServer(remoteHost : string) : Promise<string[]> {
        const output = await exec(`ssh-keyscan "${remoteHost}"`, { encoding: 'utf-8' });  // the default is 'buffer'
        if (output === '')
            return [];
        let lines: string[] = output.split('\n');
        lines = lines.filter((val) => val !== "");
        lines = lines.filter((val) => val[0] !== "#");
        return lines;
    }

	/**
	 * returns a list of host/keys related to host (ip or url)
	 **/
	getHost(host: string): HostKey[] {
		return this._getHotKeys(host);
	}

	/**
	 * Search if a given host exists on the list of known_hosts
	 **/
	async exist(host: string) {
		try {
			var hostkeys: HostKey[] = await this._getHotKeys(host);
			return hostkeys.length > 0;
		} catch (e) {
			console.log(e);
			return false;
		}
	}


	/** For some weird reason, in windows the path is not returned correctly
 	* and I need to add \ at the beginning, god knows why
	* */
	_fixWindowsPath(path : string){
		if (path[0] === "C"){
	 		var parts = path.split(":");
	 		return parts[0] + ":" + "\\" + parts[1];
		}
		return path;
   	}

	async _createTempFile(data) : string {
		return new Promise((resolve, reject) => {
			temp.open('sssh', (err, info) => {
				if (!err) {
					fs.write(info.fd, data, (err) => {
						if (err){
							console.log(err);
							reject(err)
						}
					});
					fs.close(info.fd, (err) => {
						if (err){
							console.log(err);
							reject(err)
						} else {
							resolve(info.path);
						}
					});
				}
			});
		});
	}

	/**
	 * Returns a HostKey object from a given public hostKey string and
	 * */
	async getHostKeyFromStr(hostKey: string) {
		var keyfilename = await this._createTempFile(hostKey);
		const output = await exec(`ssh-keygen -q -l -F localhost -f "${keyfilename}"`, { encoding: 'utf-8' });  // the default is 'buffer'
		return HostKey.fromString(output);
	}

	// Host to valid host list i.e. known_hosts
	async addHost(host: string, publicKey : string): Promise<void> {
		var pubKeyStored = `${host} ${publicKey}`;
		fs.appendFileSync(this.hostsFile, pubKeyStored);
	}
}
