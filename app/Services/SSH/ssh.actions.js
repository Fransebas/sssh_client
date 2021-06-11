import { createStandardAction, sshClient } from '../utils';
import { sshService } from './ssh.service';
import { sshConstants } from './ssh.constants';
import { Server } from '../../Models/Server';

export const sshActions = {
	verifyConnection: createStandardAction(sshService.verifyConnection, sshConstants, 'SSH_VERIFY_CONNECTION', 'res'),
	acceptHost : createStandardAction(sshService.addHost, sshConstants, 'SSH_ADD_HOST', 'res'),
	startConnection: createStandardAction(sshService.startConnection, sshConstants, 'SSH_CONNECT', 'isConnected'),
    createSession: createStandardAction(sshService.createSession, sshConstants, 'SSH_SESSION_SELECT', 'session'),
	getSessions: createStandardAction(sshService.getSessions, sshConstants, 'SSH_GET_SESSIONS', 'sessions'),
	changeSessionName : createStandardAction(sshService.changeSessionName, sshConstants, 'SSH_CHANGE_NAME', 'session'),
	deleteSession : createStandardAction(sshService.deleteSession, sshConstants, 'SSH_DELETE_SESSION', 'sessions'),
    selectSession: (sessionID : string) => {
        sshClient.id = sessionID;
        return {
            type: sshConstants.SSH_SESSION_SELECT,
            session: sessionID
        };
    },
	selectServer: (server: Server) => {
		return {
			type: sshConstants.SERVER_SELECTED,
			server: server
		};
	},
	disconnect: () => {
		try {
			sshService.disconnect().then(r => {});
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
