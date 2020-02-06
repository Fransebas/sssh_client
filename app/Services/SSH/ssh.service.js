import { sftpClient } from './../utils';
import { sshClient } from './../utils';
import { randomString } from '../utils';
import type { SessionModel } from '../../Models/Session';

export const sshService = {
	verifyConnection: async (options) : Promise<string> => {
		await sshClient.init(options);
		return await sshClient.verify();
	},
	addHost: async (host : string, hashedKey : string) : Promise<void> => {
		var pubKey = await sshClient.getPublicKey();
		await sshClient.registerHost(host, pubKey.Key, hashedKey);
		return ""
	},
	startConnection: async () : Promise<boolean> => {
		await sshClient.startClient();
		await sftpClient.start();
		return true;
	},
	selectSession: async (sessionID?: string = null) : Promise<SessionModel> => {
		if (sessionID == null) {
			sessionID = randomString(9);
		}
		try {
			return JSON.parse(await sshClient.sendRequest('session', sessionID));
		} catch (e) {
			console.log('e', e);
			return null;
		}
	},
	getSessions : async () : Promise<SessionModel[]> => {
		return JSON.parse(await sshClient.sendRequest('open.sessions', ""));
	},
	changeSessionName : async (session : SessionModel) => {
		return JSON.parse(await sshClient.sendRequest('session.name', JSON.stringify(session)));
	},
	disconnect: async () => {
		sshClient.disconnect();
	}
};


export class User {
	ID; //string
	constructor(obj) {
		obj && Object.assign(this, obj);
	}
}
