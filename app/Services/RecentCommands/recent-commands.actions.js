import { createSSSHAction } from '../utils';
import { recentCommandsConstants } from './recent-commands.constants';
import { rCommandsService } from './recent-commands.service';
import { sshClient } from '../utils';

export const recentCommandsActions = {
  gettingCommands: () => createSSSHAction(rCommandsService.gettingCommands,  'commands',sshClient, recentCommandsConstants, "RC_RECEIVING_COMMANDS", 'commands')
};
