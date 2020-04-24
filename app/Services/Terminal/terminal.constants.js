import { Constants } from '../../reducers/Utils';

export const terminalConstants = {
	ERASE_COMMAND: 'ERASE_COMMAND',
	PWD_PROCESSED : 'PWD_PROCESSED',
	NEW_COMMAND: 'NEW_COMMAND',
	RESIZE: 'RESIZE',
	...Constants('TERM', [
		"RECEIVING_PWD"
	])
};
