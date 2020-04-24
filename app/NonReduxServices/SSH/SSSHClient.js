import { Client } from 'ssh2';
import { PackageAssembler } from './PackageAssembler/PackageAssembler';
import { HostKey, KnownHosts } from '../KnownHosts';

import * as http from 'http';
import { Callback } from '../WorkerVirtualizer/WorkerVirtualizer';
import { SSHConfig } from '../../Models/SSHConfig';

const Denque = require("denque");

var util = require('util');

export class VerifyResonse {
	state: 'valid' | 'invalid' | 'unregistered';
	hashedKey: string;
}


export class SSSHClient implements SSSH {
	// TODO: handle errors


	conn: Client;
	config;
	_isConnected: boolean;

	channels: {} = {};


	pendingConnections = [];

	packageAssembler: PackageAssembler = new PackageAssembler();

	shouldConect: (toConnect: boolean) => void;

	options;

	resolve;

	isConnected() {
		return this._isConnected;
	}

	init(server) {
		this.options = SSHConfig.FromServer(server);
	}


	_setDefaults(options, resolve) {
		if (!options.port)
			options.port = 2222;
		if (!options.host)
			options.host = 'localhost';


		options['hostHash'] = 'sha256';
		options['hostVerifier'] = (hashedKey, callback) => {
			this._verifyHost(options.host, hashedKey, callback, resolve).then();
			return undefined;
		};

		// options['authHandler'] = (methodsLeft : string[], partialSuccess : boolean, callback) => {
		//   console.log("methodsLeft",methodsLeft);
		//   if (methodsLeft == null) {
		//     callback('none');
		//   }
		//   else if (methodsLeft.includes('none')){
		//     callback('none');
		//   }
		//   else if (methodsLeft.includes('publickey')){
		//     callback('publickey')
		//   }
		//   else if (methodsLeft.includes('password')){
		//     callback('password')
		//   }
		//   else if (methodsLeft.includes('password')){
		//     callback('password')
		//   }
		//   else if (methodsLeft.includes('agent')){
		//     callback('agent')
		//   }
		//   else if (methodsLeft.includes('keyboard-interactive')){
		//     callback('keyboard-interactive')
		//   }
		//   else if (methodsLeft.includes('keyboard-interactive')){
		//     callback('hostbased')
		//   } else {
		//     callback(false)
		//   }
		// };

		//console.log('options', options);

		return options;
	}

	static validHostKeysAlgo() {
		return [
			'RSA'
		];
	}

	verifyHost(): Promise<'valid' | 'invalid' | 'unregistered'> {
		return new Promise((resolve, reject) => {
			this.ssh_config = this._setDefaults(this.options, resolve);
			this.conn.on('error', (e) => {
				console.log('e', e);
				reject(e);
			});
			this.conn.connect(this.ssh_config);
		});
	}

	/**
	 * Tries to find the hashedKey in the saved key, if they key hasn't been validated,
	 * it returns unregistered
	 * */
	async _verifyHost(host: string, hashedKey, callback, resolve): void {
		// callback is for async purposes
		this.shouldConect = callback;


		var knownHost = new KnownHosts();
		var res = await knownHost.exist(host);
		if (!res) {
			resolve({ state: 'unregistered', hashedKey });
		} else {
			var fired = false;
			var hostsObj: HostKey[] = await knownHost.getHost(host);
			hostsObj.forEach(hostObj => {
				const buffer = Buffer.from(hostObj.hash, 'base64');
				const bufString = buffer.toString('hex');
				if (bufString === hashedKey) {
					resolve({ state: 'valid', hashedKey });
					fired = true;
				}
			});
			if (!fired) {
				resolve({ state: 'invalid', hashedKey });
			}
		}
	}

	/**
	 * Add a given host to the list, but a hash of the host key should be provided to verify identity
	 * It's necessary to test the hash again because someone could have faked hostKey but we already have
	 * hashedKey and the user is supposed to test it's validity before this step so testing equality should help
	 * prevent that attack
	 * */
	async registerHost(host: string, hostKey: string, hashedKey: string): Promise<void> {
		var knownHost = new KnownHosts();
		var hostKeyObj = await knownHost.getHostKeyFromStr(hostKey);

		const buffer = Buffer.from(hostKeyObj.hash, 'base64');
		const bufString = buffer.toString('hex');

		if (bufString === hashedKey) {
			return await knownHost.addHost(host, hostKey);
		} else {
			throw 'Key Hash doesn\'t match ';
		}

	}

	constructor(options) {
		this.conn = Client();
		this.options = options;
	}


	disconnect() {
		this.conn.destroy();
		this._isConnected = false;
		this.channels = {};
	}

	startSFTP(): Promise<any> {
		return new Promise((resolve, reject) => {
			this.conn.sftp((err, sftp) => {
				if (err) {
					resolve(null);
				}
				resolve(sftp);
			});
		});
	}

	start(): Promise<boolean> {
		return new Promise((resolve, reject) => {
			this.resolve = resolve;
			this.conn.on('error', (e) => {
				console.log('e', e);
				reject(e);
			});
			this.conn.on('ready', async () => {
				this._isConnected = true;

				// TODO: there can be async problems with the function bellow
				await this._createPendingConnections();
				resolve(this.isConnected());
			});
			this.shouldConect(true);
		});

	}

	getPublicKey(): Promise<PublicKeyShare> {
		return new Promise((resolve, reject) => {
			// TODO: make port variable
			http.get(`http://${this.options.host}:${2000}/pubKey`, (res) => {
				res.on('data', d => {
					resolve(JSON.parse(d.toString())); // as PublicKeyShare
				});
			}).on('error', reject);
		});
	}

	// Send a request, trying to emulate http request
	sendRequest(tag: string, payload: string): Promise<T> {
		while (!this.isConnected()) {
		}
		return new Promise((resolve, reject) => {
			// Here we can use any type of call, they are ignored in the server
			// i.e. shell, exec, etc..
			// but I'm going to use sell because only receives one argument namely the function

			this.conn.exec('request&' + tag, (err, channel) => {
				// console.log('channel created', { err, channel });
				channel.on('data', (data) => {
					//console.log("message  recieved", { tag, data });
					const encoder = new util.TextDecoder();
					data = encoder.decode(data);
					//resolve(data);
					this.packageAssembler.addPackage(JSON.parse(data), resolve);
				}).write(payload);
				// the tag represent the action we want to activate on the server
			});
		});
	}

	// returns the channel to make subsequent write calls and send data
	// the tag is the desired action we want to call in the server
	_openChannel(tag: string,
	             onReadyWriting: () => void = () => {},
	             ef: (string) => void = () => {},
	) {
		this.conn.exec('channel&' + tag, (err, channel) => {
			if (err)
				ef(err);
			else {
				onReadyWriting && onReadyWriting(new IOChannelWrapper(channel));

				// channel.on('data', (data) => {
				// 	const encoder = new util.TextDecoder();
				// 	data = encoder.decode(data);
				// 	f(data);
				// 	//this.packageAssembler.addPackage(JSON.parse(data), f);
				// 	if (!received) {
				// 		received = true;
				// 		resolve(received);
				// 	}
				// });
				//
				// channel.on('close', (code, signal) => {
				// 	ef({ code, signal });
				// 	// Remove tag
				// 	this.channels[tag] = null;
				// });
				// // the tag represent the action we want to activate on the server
				// this.channels[tag] = channel;
			}
		});
	}


	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	openChannel(tag: string,
	                  onChannel: () => void = () => {
	                  },
	                  onError: () => void = () => {
	                  }
	) {
		// If we haven't establish a connection, store the request for later initialization
		// else just do the connection
		if (this.isConnected()) {
			this._openChannel(tag, onChannel, onError);
		} else {
			this.pendingConnections.push({ tag, onChannel });
		}
	}


	// Creates all channels that were waiting
	async _createPendingConnections() {
		// we could make all this in an async manner but for simplicity
		// we will make them one after the other
		// regardless this is not a big optimization because under normal conditions
		// this should only happen onece and shouldn't take more than 2 seconds
		for (let i = 0; i < this.pendingConnections.length; i++) {
			var channelReq = this.pendingConnections[i];
			await this._openChannel(channelReq.tag, channelReq.onChannel);
		}
		this.pendingConnections = [];
	}

	close() {
		this.channels = {};
		this.conn = null;
	}


	// sendInChannel(tag: string, data: string) {
	// 	if (tag in this.channels) {
	// 		this.channels[tag].write(data);
	// 	} else {
	// 		console.log('this.channels', this.channels);
	// 		console.log(`channel ${tag} not in map`);
	// 	}
	// }
}

export class IOChannelWrapper {
	channel;
	queue = new Denque();
	inputFunction = null;

	constructor(channel) {
		channel.on('data', (data) => {
			if (this.inputFunction){
				const encoder = new util.TextDecoder();
				data = encoder.decode(data);
				this.inputFunction(data);
			} else {
				this.queue.push(data);
			}

		});
		this.channel = channel;
	}

	write(data: string) {
		this.channel.write(data);
	}

	onInput(f: (data: string) => void) {
		// TODO: I have some multithread worries, but maybe I shouldn't worry because of V8 js
		while (!this.queue.isEmpty()){
			var d = this.queue.pop();
			f(d);
		}
		this.inputFunction = f;
	}

	onClose(f: (data: string) => void) {
		this.channel.on('close', (code, signal) => {
			f({ code, signal });
		});
	}
}


export class PublicKeyShare {
	Key: string;
	Hash: string;
	Mnemonic: string;
}


export interface SSSH {
	// TODO: handle errors


	isConnected(): Promise<boolean>;

	_setDefaults(options, resolve): void;

	verifyHost(): Promise<'valid' | 'invalid' | 'unregistered'>;

	/**
	 * Add a given host to the list, but a hash of the host key should be provided to verify identity
	 * It's necessary to test the hash again because someone could have faked hostKey but we already have
	 * hashedKey and the user is supposed to test it's validity before this step so testing equality should help
	 * prevent that attack
	 * */
	registerHost(host: string, hostKey: string, hashedKey: string): Promise<void>;

	disconnect(): Promise<any>;

	startSFTP(): Promise<any>;

	start(): Promise<boolean>;

	getPublicKey(): Promise<PublicKeyShare>;

	// Send a request, trying to emulate http request
	sendRequest(tag: string, payload: string): Promise<any>;


	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	openChannel(callback: Callback, tag: string): Promise<any>;


	sendInChannel(tag: string, data: string): Promise<void>;
}
