import { Module } from '../../types';
import { createStandardAction } from '../../utils';
import { textEditorService } from '../textEditor.service';
import { textEditorConstants } from '../textEditor.constants';


class TextEditorCommands extends Module {
	getName(): string {
		throw 'TextEditorCommands';
	}

	reduce(state: any, action: any): any {
		throw 'Get reduce is not implemented';
	}

	constants: { [name]: string } = {

	};

	getInitialState(): any {
		return {
			prompt: string = '',
			stdin: string = ''
		};
	}

	/**
	 * Dictionary of dispatchable actions
	 * */
	dispatchActions = {
		save: createStandardAction(textEditorService.save, textEditorConstants, 'TEXT_EDITOR_SAVE', 'err'),
	};

}



