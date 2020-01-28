import { DirectoriesManager } from './DirectoriesManager/DirectoriesManager';
import { sshClient } from '../Services/utils';

const execSync = require('child_process').execSync;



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

function exec(command): Promise<string> {
	const exec = require('child_process').exec;

	return new Promise((resolve, reject) => {
		exec(command, (err, stdout, stderr) => {
			if (!err) {
				resolve(stdout);
			} else {
				console.log("stderr",stderr);
				reject(err);
			}
		});
	});

}

export class KnownHosts {

	hostsFile: string;

	constructor() {
		this.hostsFile = DirectoriesManager.configFolder('known_hosts');
		execSync(`touch "${this.hostsFile}"`, { encoding: 'utf-8' });
	}

	async _getHotKeys(host: string): HostKey[] {
		const output = await exec(`ssh-keygen -q -l -f "${this.hostsFile}" -F ${host}`, { encoding: 'utf-8' });  // the default is 'buffer'
		if (output === '')
			return [];
		var lines: string[] = output.split('\n');
		lines = lines.filter((val) => val !== "");
		return lines.map(line => HostKey.fromString(line) );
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
			return false;
		}
	}


	/**
	 * Returns a HostKey object from a given public hostKey string and
	 * */
	async getHostKeyFromStr(hostKey: string) {
		const output = await exec(`ssh-keygen -q -l -F localhost -f /dev/stdin <<<'localhost ${hostKey}'`, { encoding: 'utf-8' });  // the default is 'buffer'
		return HostKey.fromString(output);
	}

	// Host to valid host list i.e. known_hosts
	async addHost(host: string, publicKey : string): Promise<void> {
		var pubKeyStored = `${host} ${publicKey}`;
		await exec(`echo "${pubKeyStored}" >> "${this.hostsFile}"`, { encoding: 'utf-8' });
	}
}
