import { Server } from '../../../Models/Server';
import { PublicKeyShare } from '../SSSHClient';
import { VirtualWorkerClient } from '../../WorkerVirtualizer/WorkerVirtualizer';
import type { SFTP } from '../SFTP/SFTPClient';
import { SFTPMultithreadClient } from './SFTPInterface';
import type { SSSH } from '../SSSHClient';

function CreateClass(prefix, obj) {
	var aux = {};
	var methods = Object.getOwnPropertyNames(obj);
	methods.forEach(prop => {
		console.log('sup', prop);
		if (typeof obj[prop] === 'function') {
			aux[prop] = (...args) => {
				console.log(this._prefix + prop);
				return this.client._call(this._prefix + prop, args);
			};
		}
	});
	return aux;
}


/**
 * This runs in the main thread
 * */
export class SSHMultithreadClient implements SSSH {
	worker;

	client: VirtualWorkerClient;

	_prefix: string = 'SSHClient_';

	constructor() {
		//NonReduxServices/SSH/SSHMultithread/
		//this.worker = new Worker('./NonReduxServices/SSH/SSHMultithread/SSHWorker.js'); // , { type: 'module' }
		this.worker = new Worker('./../dist/worker.js'); // , { type: 'module' }
		this.client = new VirtualWorkerClient(this.worker);
		var names = [
			"init",
			"start",
			"verifyHost",
			"registerHost",
			"disconnect",
			"start",
			"sendRequest",
			"isConnected",
			"isConnected",
			"getPublicKey",
			"sendInChannel"
		];

		names.forEach( name => {
			this[name] = (...args) => {
				return this.client._call(this._prefix + name, ...args);
			};
		});
	}

	async startSFTP(): Promise<SFTP> {
		await this.client._call(this._prefix + 'startSFTP');
		return new SFTPMultithreadClient(this.client);
	}

	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	openChannel(tag: string, f: (string) => void) {
		var callback = {
			callback: f,
			callbackError: () => {
			}
		};
		return this.client._chanel(this._prefix + 'openChannel', callback, tag);
	}

}
