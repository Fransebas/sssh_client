import { Constants } from '../../reducers/Utils';

export const textEditorCommandsConstants = {
	...Constants('TEXT_EDITOR', [
		'SAVE',
		'OPEN',
	]),
	UPDATE_TEXT : 'UPDATE_TEXT',
	SAVE : 'SAVE',
};
