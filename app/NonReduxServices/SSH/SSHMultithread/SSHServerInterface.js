
import { SSSHClient } from '../SSSHClient';
import { SFTPClient } from '../SFTP/SFTPClient';
import { SSHConfig } from '../../../Models/SSHConfig';

/**
 * This code runs on the worker side
 * An interface between VirtualWorkerServer and SSHClient and SFTPClient
 * */
export class SSHServerInterface {

	sshClient: SSSHClient;
	sftpClient: SFTPClient;

	SSHClient_init(server: Server) {
		this.sshClient = new SSSHClient(SSHConfig.FromServer(server));
		this.sftpClient = new SFTPClient(this.sshClient);
	}

	SSHClient_isConnected() {
		return this.sshClient.isConnected();
	}

	SSHClient_verifyHost() {
		return this.sshClient.verifyHost();
	}

	SSHClient_registerHost(host: string, hostKey: string, hashedKey: string) {
		return this.sshClient.registerHost(host, hostKey, hashedKey);
	}

	SSHClient_disconnect() {
		return this.sshClient.disconnect();
	}

	SSHClient_startSFTP() {
		return this.sshClient.startSFTP();
	}

	SSHClient_start() {
		return this.sshClient.start();
	}

	SSHClient_getPublicKey() {
		return this.sshClient.getPublicKey();
	}

	SSHClient_sendRequest(tag: string, payload: string) {
		return this.sshClient.sendRequest(tag, payload);
	}

	SSHClient_openChannel(callback: Callback, tag: string) {
		this.sshClient.openChannel(tag, (p) => callback.callback(p)).then();
	}

	SSHClient_sendInChannel(tag: string, data: string) {
		return this.sshClient.sendInChannel(tag, data);
	}


	SFTPClient_start() {
		return this.sftpClient.start();
	}

	SFTPClient_read(remotePath: string) {
		return this.sftpClient.read(remotePath);
	}

	SFTPClient_write(remotePath: string, data: string) {
		return this.sftpClient.write(remotePath, data);
	}

	SFTPClient_download(callback: Callback, remotePath: string, localPath: string) {
		return this.sftpClient.download(remotePath, localPath, (p) => callback.callback(p));
	}

	SFTPClient_upload(callback: Callback, localPath: string, remotePath: string) {
		return this.sftpClient.upload(localPath, remotePath, (p) => callback.callback(p));
	}

	SFTPClient_ls(path) {
		return this.sftpClient.ls(path);
	}

	SFTPClient_info(path) {
		return this.sftpClient.info(path);
	}
}
