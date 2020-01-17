// Wrapper for SSSHClient to manage the SFTP
// This class if for more order
import { SSSHClient } from '../SSSHClient';
import { SFTPStream } from 'ssh2';
import { Client } from 'ssh2';

export class SFTPClient {
	ssshClient: SSSHClient;
	isConnected: boolean;
	sftp;

	constructor(ssshClient: SSSHClient) {
		this.ssshClient = ssshClient;
	}

	async start(): Promise<boolean> {
		if (!this.ssshClient.isConnected())
			throw 'ssshClient hasn\'t been started';
		if (!this.ssshClient)
			throw 'ssshClient is null';
		this.sftp = await this.ssshClient.startSFTP();
		if (this.sftp)
			return true;
		return false;
	}

	read(remotePath: string): Promise<string> {
		return new Promise((resolve, reject) => {
			this.sftp.open(remotePath, 'r', (err, handle) => {
				if (err) {
					console.log('error reading file ' + remotePath, err);
					reject(err);
				}
				var buffer = Buffer.alloc(1000000); // 1 MB
				this.sftp.read(handle, buffer, 0, 1000000, 0, (err, bytesRead, buffer, position) => {
					if (err) {
						console.log('error reading file ' + remotePath, err);
						reject(err);
					}
					// Best effor to close the file
					this.sftp.close(handle, () => {
					});
					resolve(buffer.slice(0, bytesRead).toString());
				});
			});
		});
	}

	write(remotePath: string, data: string): Promise<string> {
		return new Promise((resolve, reject) => {

			this.sftp.open(remotePath, 'w', (err, handle) => {
				console.log('handle', handle);
				if (err) {
					console.log('error reading file ' + remotePath, err);
					reject(err);
				}
				var buffer = new Buffer(data);
				this.sftp.write(handle, buffer, 0, buffer.length, 0, (err) => {
					if (err) {
						console.log('error writing file ' + remotePath, err);
						reject(err);
					} else {
						resolve();
					}
				});
			});
		});
	}

	// write(remotePath: string, data: string): Promise<string> {
	// 	return new Promise((resolve, reject) => {
	// 		this.sftp.write(remotePath, data, 0, data.length, 0, (err) => {
	// 			if (err) {
	// 				console.log('error writing file ' + remotePath, err);
	// 				reject(err);
	// 			} else {
	// 				resolve();
	// 			}
	// 		});
	// 	});
	// }

	dowload(remotePath: string, localPath: string) {
		return new Promise((resolve, reject) => {
			this.sftp.fastGet(remotePath, localPath, (err) => {
				if (err)
					reject(err);
				else
					resolve();
			});
		});
	}

	upload(localPath: string, remotePath: string) {
		return new Promise((resolve, reject) => {
			this.sftp.fastPut(localPath, remotePath, (err) => {
				if (err)
					reject(err);
				else
					resolve();
			});
		});
	}


	ls(path) {
		return new Promise((resolve, reject) => {
			this.sftp.readdir(path, (err, data) => {
				if (err) {
					console.log('ERROR', err);
					reject(err);
				}
				resolve(data);
			});
		});
	}

	info(path) {
		return new Promise((resolve, reject) => {
			this.sftp.stat(path, (err, data) => {
				if (err)
					reject(err);
				resolve(data);
			});
		});
	}


}
