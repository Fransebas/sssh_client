import { createStandardAction } from '../utils';
import { sshService } from './ssh.service';
import { sshConstants } from './ssh.constants';

export const sshActions = {
  startConnection: createStandardAction(sshService.startConnection, sshConstants, 'SSH_CONNECT', 'isConnected')
};
