import { SSSHClient } from '../NonReduxServices/SSH/SSSHClient';
import { SFTPClient } from '../NonReduxServices/SSH/SFTP/SFTPClient';

export function createStandardAction(operation, constants, type, parameter): (p: any) => {} {
	return (...parameters) => {
		return {
			type,
			payload: operation(...parameters)
				.then(data => {
					return {[parameter]:data};
				})
		};
	};
}


export function createSSSHAction(onChannel, tag: string, sshClient: SSSHClient, constants, type: string, responseName) {
	return dispatch => {
		sshClient.openChannel(tag, (channel) => {
			dispatch({ type: constants[type + '_FULFILLED']});
			onChannel(channel);
		}, (error) => {
			failure(error);
		});

		// sshClient.openChannel(tag, (data) => {
		// 	dispatch(success(operation(data)));
		// }, (error) => {
		// 	return failure(error);
		// });


		return request();

	};

	function request(...parameters) {
		return { type: constants[type + '_PENDING'], parameters };
	}

	function success(data) {
		return { type: constants[type + '_FULFILLED'], [responseName]: data };
	}

	function failure(error) {
		return { type: constants[type + '_REJECTED'], error };
	}
}


export var sshClient = new SSSHClient();
export var sftpClient = new SFTPClient(sshClient);


export function randomString(length) {
	var result = '';
	var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	var charactersLength = characters.length;
	for (var i = 0; i < length; i++) {
		result += characters.charAt(Math.floor(Math.random() * charactersLength));
	}
	return result;
}
