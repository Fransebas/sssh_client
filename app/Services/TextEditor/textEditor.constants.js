import { Constants } from '../../reducers/Utils';

export const textEditorConstants = {
	...Constants('TEXT_EDITOR', [
		'SAVE',
		'OPEN',
	]),
	UPDATE_TEXT : 'UPDATE_TEXT',
	SAVE : 'SAVE',
};

export const COMMANDS_CONSTANTS = {
	save : "save"
};
