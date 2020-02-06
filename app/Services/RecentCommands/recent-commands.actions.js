import { createSSSHAction, createStandardAction } from '../utils';
import { recentCommandsConstants } from './recent-commands.constants';
import { rCommandsService } from './recent-commands.service';
import { sshClient } from '../utils';

export const recentCommandsActions = {
	gettingCommands: () => createSSSHAction(rCommandsService.gettingCommands, 'commands', sshClient, recentCommandsConstants, 'RC_RECEIVING_COMMANDS', 'commands'),
	getLocalCommand: createStandardAction(rCommandsService.getLocalCommand, recentCommandsConstants, 'RC_GET_LOCAL_COMMAND', 'localCommands'),
	saveLocalCommand: createStandardAction(rCommandsService.saveLocalCommand, recentCommandsConstants, 'RC_SAVE_LOCAL_COMMAND', 'localCommands'),
	deleteLocalCommand: createStandardAction(rCommandsService.deleteLocalCommand, recentCommandsConstants, 'RC_DELETE_LOCAL_COMMAND', 'localCommands')

};
