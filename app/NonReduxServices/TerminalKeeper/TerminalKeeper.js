import { Terminal } from 'xterm';
import { sshClient } from '../../Services/utils';
import { SSSHClient } from '../SSH/SSSHClient';

/**
 * Deprecated, this code was made when the components only lived while they where on the screen, but now the components
 * live until the screen is close, so this is deprecated but I'm going to keep it just in case
 * */
class TerminalKeeper {
	xterm : Terminal;
	sshClient : SSSHClient;


	async init() {
		// TODO this only work once
		this.sshClient = sshClient;
		this.xterm = new Terminal();

		this.xterm.on('data', this.onUserInput);
		this.xterm.on('resize', this.onResize);

		await this.sshClient.openChannel('terminal', (data) => {
			console.log("terminal input ", data);
			this.onData(data)
		});
		await this.sshClient.openChannel("terminal.resize", () => {});

	}


	link(container) : Terminal{
		this.xterm.open(container);

		return this.xterm;
	}

	unlink(){

	}

	// This should only be data coming from the server
	onData(data : string){
		this.xterm && this.xterm.write(data);
	}

	// This is data coming from the user input and should only be sent to the server
	// not written into the xterm
	onUserInput(data){
		console.log("hi");
		if (sshClient.isConnected) {
			console.log("user input", {data});
			sshClient.sendInChannel('terminal', data).then(r => {});
		} else
			console.log("Not conected")
	}

	onResize(e){
		console.log(e);
		if (this.xterm) {
			this.xterm && sshClient.sendRequest('terminal.resize', JSON.stringify({
				//X: this.container.clientWidth,
				//Y: this.container.clientHeight,
				X: 100,
				Y: 100,
				Cols: this.xterm.cols,
				Rows: this.xterm.rows
			}));
			this.xterm.fit();
			this.xterm.resize(Math.round(this.xterm.cols), Math.round(this.xterm.rows));
		}
	}
}

class TerminalList {
	keepers : { [id : string] : TerminalKeeper}= {};
	link(id : string, container : JSX.Element) : Terminal {
		var keeper : TerminalKeeper;
		if (id in this.keepers){
			keeper = this.keepers[id];
		} else {
			keeper = new TerminalKeeper();
			keeper.init().then();
			this.keepers[id] = keeper;
		}
		return keeper.link(container);
	}
	unlink(id){
		var keeper = this.keepers[id];
		delete this.keepers[id];
		keeper.unlink();
	}
}

export var terminalList = new TerminalList();
