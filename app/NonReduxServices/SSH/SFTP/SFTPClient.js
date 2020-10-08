// Wrapper for SSSHClient to manage the SFTP
// This class if for more order
import { SSSHClient } from '../SSSHClient';
import { SFTPStream } from 'ssh2';
import { Client } from 'ssh2';


export interface SFTP {

	start(): Promise<boolean>;

	read(remotePath: string): Promise<string>;

	write(remotePath: string, data: string): Promise<string>;

	download(remotePath: string, localPath: string, step: (percentage: number) => void): Promise<void>;

	upload(localPath: string, remotePath: string, step: (percentage: number) => void): Promise<void>;

	ls(path): Promise<string>;

	info(path): Promise<string>;

}

export class SFTPClient implements SFTP {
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
				this.sftp.read(handle, buffer, 0, 1000000, 0, (err, bytesRead, buffer2, position) => {
					// TODO: For some reason if you read from buffer2 only works one time
					if (err) {
						console.log('error reading file ' + remotePath, err);
						reject(err);
					} else {
						// Best effor to close the file
						this.sftp.close(handle, (e) => {
							if (e)
								console.log("sftp close", e)
						});
						resolve(buffer.slice(0, bytesRead).toString());
					}
				});
			});
		});
	}

	/** File System Flags#

	 The following flags are available wherever the flag option takes a string.

	 'a': Open file for appending. The file is created if it does not exist.

	 'ax': Like 'a' but fails if the path exists.

	 'a+': Open file for reading and appending. The file is created if it does not exist.

	 'ax+': Like 'a+' but fails if the path exists.

	 'as': Open file for appending in synchronous mode. The file is created if it does not exist.

	 'as+': Open file for reading and appending in synchronous mode. The file is created if it does not exist.

	 'r': Open file for reading. An exception occurs if the file does not exist.

	 'r+': Open file for reading and writing. An exception occurs if the file does not exist.

	 'rs+': Open file for reading and writing in synchronous mode. Instructs the operating system to bypass the local file system cache.

	 This is primarily useful for opening files on NFS mounts as it allows skipping the potentially stale local cache. It has a very real impact on I/O performance so using this flag is not recommended unless it is needed.

	 This doesn't turn fs.open() or fsPromises.open() into a synchronous blocking call. If synchronous operation is desired, something like fs.openSync() should be used.

	 'w': Open file for writing. The file is created (if it does not exist) or truncated (if it exists).

	 'wx': Like 'w' but fails if the path exists.

	 'w+': Open file for reading and writing. The file is created (if it does not exist) or truncated (if it exists).

	 'wx+': Like 'w+' but fails if the path exists.
	 * */
	async write(remotePath: string, data: string, flag: string = 'w+'): Promise<string> {
		// var stream = this.sftp.createWriteStream(remotePath, {
		// 	flags: flag,
		// 	encoding: null,
		// 	mode: 0o666,
		// 	autoClose: true
		// });
		// console.dir(stream);
		// console.log('stream', stream);
		//
		// const { Readable } = require('stream');
		// const readable = Readable.from([data]);
		//
		//
		// readable.pipe(stream);


		return new Promise((resolve, reject) => {

			this.sftp.open(remotePath, flag, (err, handle) => {
				console.log('handle', handle);
				if (err) {
					console.log('error reading file ' + remotePath, err);
					reject(err);
				} else {
					var buffer = new Buffer(data);
					this.sftp.write(handle, buffer, 0, buffer.length, 0, (err) => {
						if (err) {
							console.log('error writing file ' + remotePath, err);
							reject(err);
						} else {
							resolve();
							this.sftp.close(handle, (e) => {
								if (e)
									console.log("sftp close", e)
							});
						}
					});
				}
			});
		});
	}

	download(remotePath: string, localPath: string, step: (percentage: number) => void) {
		return new Promise((resolve, reject) => {
			this.sftp.fastGet(remotePath, localPath, { step: (current, chunk, total) => step && step(current / total) }, (err) => {
				if (err)
					reject(err);
				else
					resolve();
			});
		});
	}

	upload(localPath: string, remotePath: string, step: (percentage: number) => void) {
		return new Promise((resolve, reject) => {
			this.sftp.fastPut(localPath, remotePath, { step: (current, chunk, total) => step && step(current / total) }, (err) => {
				if (err)
					reject(err);
				else
					resolve();
			});
		});
	}


	ls(path) {
		//console.log("path", path);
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
				if (err) {
					//reject(err);
					return;
				}
				var d = {
					path : path,
					isDirectory: data.isDirectory(),
					isFile: data.isFile(),
					isSymbolicLink: data.isSymbolicLink()
				};
				resolve(d);
			});
		});
	}


}
