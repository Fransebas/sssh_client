import { Constants } from '../../reducers/Utils';

export const recentCommandsConstants = {
	PROCESS_CMD : "PROCESS_CMD",
	...Constants('RC', [
		'RECEIVING_COMMANDS',
		'GET_LOCAL_COMMAND',
		'DELETE_LOCAL_COMMAND',
		'SAVE_LOCAL_COMMAND'
	])
};
