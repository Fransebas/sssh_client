import { Client } from 'ssh2';
import { PackageAssembler } from './PackageAssembler/PackageAssembler';
import { Server } from '../../Models/Server';
import { SSHConfig } from '../../Models/SSHConfig';
import { HostKey, KnownHosts } from '../KnownHosts';

import * as http from 'http';

var util = require('util');

export class VerifyResonse {
	state : 'valid' | 'invalid' | 'unregistered' ;
	hashedKey: string;
}

// interface SSSHClient {
//   startSFTP(): Promise<any>
//
//   start(): Promise<boolean>
//
//   sendRequest(tag: string, payload: string): Promise<T>
//
//   openChannel(tag: string, f: (string) => void): Promise<any>
//
//   sendInChannel(tag: string, data: string)
// }

// Currently it will only support one session, but this will easy the use of multiple
export class MultiSessionSSSHCLient {
	ssshClient: SSSHClient;

	constructor() {
	}

	init(server: Server) {
		this.ssshClient = new SSSHClient(SSHConfig.FromServer(server));
	}

	verify(): Promise<VerifyResonse> {
		return this.ssshClient.verifyHost();
	}

	startClient() {
		return this.ssshClient.start();
	}

	registerHost(host: string, hostKey: string, hashedKey: string) : Promise<void> {
		return this.ssshClient.registerHost(host,hostKey, hashedKey);
	}

	disconnect() {
		this.ssshClient.disconnect();
		return true;
	}

	startSFTP(): Promise<any> {
		return this.ssshClient.startSFTP();
	}

	start(): Promise<boolean> {
		return this.ssshClient.start();
	}

	// Send a request, trying to emulate http request
	sendRequest(tag: string, payload: string): Promise<T> {
		if (payload == null)
			payload = '';
		return this.ssshClient.sendRequest(tag, payload);
	}

	isConnected() {
		return this.ssshClient.isConnected;
	}

	getPublicKey(): Promise<PublicKeyShare> {
		return this.ssshClient.getPublicKey();
	}


	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	async openChannel(tag: string, f: (string) => void): Promise<any> {
		return this.ssshClient.openChannel(tag, f);
	}

	// Send message through channel
	sendInChannel(tag: string, data: string) {
		return this.ssshClient.sendInChannel(tag, data);
	}

}

export class SSSHClient {
	// TODO: handle errors


	conn: Client;
	config;
	isConnected: boolean;

	channels: {} = {};


	pendingConnections = [];

	packageAssembler: PackageAssembler = new PackageAssembler();

	shouldConect: (toConnect: boolean) => void;

	options;

	resolve;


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

		console.log('options', options);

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
			this.conn.connect(this.ssh_config);
		});
	}

	/**
	 * Tries to find the hashedKey in the saved key, if they key hasn't been validated,
	 * it returns unregistered
	 * */
	async _verifyHost(host: string, hashedKey, callback, resolve) : void {
		// callback is for async purposes
		this.shouldConect = callback;


		var knownHost = new KnownHosts();
		var res = await knownHost.exist(host);
		if (!res) {
			resolve({ state : 'unregistered', hashedKey});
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
			if (!fired){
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
	async registerHost(host: string, hostKey: string, hashedKey: string) : Promise<void> {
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
		console.log(options);
		this.conn = Client();
		this.options = options;
	}


	disconnect() {
		this.conn.destroy();
		this.isConnected = false;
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
				console.log("e", e);
				reject(e);
			});
			this.conn.on('ready', async () => {
				this.isConnected = true;

				// TODO: there can be async problems with the function bellow
				await this._createPendingConnections();
				resolve(this.isConnected);
			});
			this.shouldConect(true);
		});

	}

	getPublicKey(): Promise<PublicKeyShare> {
		return new Promise((resolve, reject) => {
			// TODO: make port variable
			http.get(`http://${this.options.host}:${2000}/pubKey`,  (res) =>{
				res.on('data', d => {
					resolve( JSON.parse(d.toString())); // as PublicKeyShare
				});
			}).on('error', reject);
		});
	}

	// Send a request, trying to emulate http request
	sendRequest(tag: string, payload: string): Promise<T> {
		while (!this.isConnected) {
		}
		return new Promise((resolve, reject) => {
			// Here we can use any type of call, they are ignored in the server
			// i.e. shell, exec, etc..
			// but I'm going to use sell because only receives one argument namely the function
			this.conn.exec(tag, (err, channel) => {
				//
				// console.log('channel created', { err, channel });
				channel.on('data', (data) => {
					//console.log("message  recieved", { tag, data });
					const encoder = new util.TextDecoder();
					data = encoder.decode(data);
					this.packageAssembler.addPackage(JSON.parse(data), resolve);
				}).write(payload);
				// the tag represent the action we want to activate on the server
			});
		});
	}

	// returns the channel to make subsequent write calls and send data
	// the tag is the desired action we want to call in the server
	_openChannel(tag: string, f: (string) => void) {
		// TODO: handle errors
		let received = false;
		return new Promise((resolve, reject) => {
			this.conn.exec(tag, (err, channel) => {
				channel.on('data', (data) => {
					const encoder = new util.TextDecoder();
					data = encoder.decode(data);
					this.packageAssembler.addPackage(JSON.parse(data), f);
					if (!received) {
						received = true;
						resolve(received);
					}
				});
				// the tag represent the action we want to activate on the server
				this.channels[tag] = channel;
			});
		});
	}


	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	async openChannel(tag: string, f: (string) => void): Promise<any> {

		if (tag in this.channels)
			return;
		// If we haven't establish a connection, store the request for later initialization
		// else just do the connection
		if (this.isConnected) {
			await this._openChannel(tag, f);
		} else {
			this.pendingConnections.push({ tag, f });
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
			await this._openChannel(channelReq.tag, channelReq.f);
		}
		this.pendingConnections = [];
	}


	sendInChannel(tag: string, data: string) {
		if (tag in this.channels) {
			this.channels[tag].write(data);
		} else {
			console.log("this.channels",this.channels);
			console.log(`channel ${tag} not in map`);
		}
	}
}


export class PublicKeyShare {
	Key : string;
	Hash : string;
	Mnemonic : string;
}
