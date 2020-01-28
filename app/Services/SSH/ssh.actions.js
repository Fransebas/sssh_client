import { createSSSHAction, createStandardAction } from '../utils';
import { sshService } from './ssh.service';
import { sshConstants } from './ssh.constants';
import { Server } from '../../Models/Server';

export const sshActions = {
	verifyConnection: createStandardAction(sshService.verifyConnection, sshConstants, 'SSH_VERIFY_CONNECTION', 'res'),
	acceptHost : createStandardAction(sshService.addHost, sshConstants, 'SSH_ADD_HOST', 'res'),
	startConnection: createStandardAction(sshService.startConnection, sshConstants, 'SSH_CONNECT', 'isConnected'),
	selectSession: createStandardAction(sshService.selectSession, sshConstants, 'SSH_SESSION_SELECT', 'session'),
	getSessions: createStandardAction(sshService.getSessions, sshConstants, 'SSH_GET_SESSIONS', 'sessions'),
	selectServer: (server: Server) => {
		return {
			type: sshConstants.SERVER_SELECTED,
			server: server
		};
	},
	disconnect: () => {
		try {
			sshService.disconnect();
		} catch (e) {
			return {
				type: sshConstants.DISCONNECT,
			};
		}
		return {
			type: sshConstants.DISCONNECT,
		};
	}
};
