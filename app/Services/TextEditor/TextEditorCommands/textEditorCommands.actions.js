import { createStandardAction } from '../utils';
import { Server } from '../../Models/Server';
import { textEditorCommandsConstants } from './textEditor.constants';
import { textEditorCommandsService } from './textEditor.service';

export const textEditorActions = {
	save:createStandardAction(textEditorCommandsService.save, textEditorCommandsConstants, 'TEXT_EDITOR_SAVE', 'err'),
	open:createStandardAction(textEditorCommandsService.open, textEditorCommandsConstants, 'TEXT_EDITOR_OPEN', 'path'),
};
