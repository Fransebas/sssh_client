import { createStandardAction } from '../utils';
import { Server } from '../../Models/Server';
import { textEditorConstants } from './textEditor.constants';
import { textEditorService } from './textEditor.service';

export const textEditorActions = {
	save:createStandardAction(textEditorService.save, textEditorConstants, 'TEXT_EDITOR_SAVE', 'path'),
	open:createStandardAction(textEditorService.open, textEditorConstants, 'TEXT_EDITOR_OPEN', 'path'),
	localsave : createStandardAction(textEditorService.savelocal, textEditorConstants, 'TEXT_EDITOR_OPEN', 'path'),
	command: (cmmnd : string) =>{
		return {
			type:cmmnd,
			command : cmmnd,
			isCommand: true
		}
	}
};
