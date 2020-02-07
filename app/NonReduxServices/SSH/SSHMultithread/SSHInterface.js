import { Server } from '../../../Models/Server';
import { SSHConfig } from '../../../Models/SSHConfig';
import { PublicKeyShare, SSSHClient, VerifyResonse } from '../SSSHClient';
import { VirtualWorkerClient } from '../../WorkerVirtualizer/WorkerVirtualizer';



export class SSHMUltithreadClient {
	worker;

	client : VirtualWorkerClient;

	constructor() {
		//NonReduxServices/SSH/SSHMultithread/
		this.worker = new Worker('./SSHWorker.js', { type: 'module' });
		this.client = new VirtualWorkerClient(this.worker);


		this.test().then();
	}

	async test(){
		var r = await this.client._call("echo", "hi");
		console.log("res", r);
	}


	init(server: Server) {

	}

	verify(): Promise<VerifyResonse> {

	}

	startClient() {

	}

	registerHost(host: string, hostKey: string, hashedKey: string) : Promise<void> {

	}

	disconnect() {

	}

	startSFTP(): Promise<any> {

	}

	start(): Promise<boolean> {

	}

	// Send a request, trying to emulate http request
	sendRequest(tag: string, payload: string): Promise<T> {

	}

	isConnected() {

	}

	getPublicKey(): Promise<PublicKeyShare> {

	}


	// Opens a communication channel with the server,
	// If the connection isn't stablished it stores the information to later initialization
	// the tag is the desired action we want to call in the server
	async openChannel(tag: string, f: (string) => void): Promise<any> {

	}

	// Send message through channel
	sendInChannel(tag: string, data: string) {

	}

}
