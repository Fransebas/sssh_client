import { createSSSHAction, createStandardAction } from '../utils';
import { recentCommandsConstants } from './recent-commands.constants';
import { rCommandsService } from './recent-commands.service';
import { sshClient } from '../utils';
import { Command } from './Models/Command';

export const recentCommandsActions = {
	gettingCommands: (f) => createSSSHAction(f, 'commands', sshClient, recentCommandsConstants, 'RC_RECEIVING_COMMANDS', 'commands'),
	getLocalCommand: createStandardAction(rCommandsService.getLocalCommand, recentCommandsConstants, 'RC_GET_LOCAL_COMMAND', 'localCommands'),
	saveLocalCommand: createStandardAction(rCommandsService.saveLocalCommand, recentCommandsConstants, 'RC_SAVE_LOCAL_COMMAND', 'localCommands'),
	deleteLocalCommand: createStandardAction(rCommandsService.deleteLocalCommand, recentCommandsConstants, 'RC_DELETE_LOCAL_COMMAND', 'localCommands'),
	processCommands: (rawCmd) => {
		var commands = JSON.parse(rawCmd);
		commands.map(a => new Command(a));
		return {
			type : recentCommandsConstants.PROCESS_CMD,
			commands
		};
	}
};
