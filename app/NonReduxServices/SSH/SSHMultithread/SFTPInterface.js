import type { SFTP } from '../SFTP/SFTPClient';
import { VirtualWorkerClient } from '../../WorkerVirtualizer/WorkerVirtualizer';

export class SFTPMultithreadClient implements SFTP {
	client: VirtualWorkerClient;
	_prefix: string = 'SFTPClient_';

	constructor(client) {
		this.client = client;

		var names = [
			"start",
			"read",
			"write",
			"ls",
			"info"
		];

		names.forEach( name => {
			this[name] = (...args) => {
				return this.client._call(this._prefix + name, ...args);
			};
		});
	}

	download(remotePath: string, localPath: string, onStep: (p) => void) {
		var callback = {
			callback: onStep,
			callbackError: () => {
			}
		};
		this.client._chanel(this._prefix + 'download', callback, remotePath, localPath);
	}

	upload(remotePath: string, localPath: string, onStep: (p) => void) {
		var callback = {
			callback: onStep,
			callbackError: () => {
			}
		};
		this.client._chanel(this._prefix + 'upload', callback, remotePath, localPath);
	}

}
