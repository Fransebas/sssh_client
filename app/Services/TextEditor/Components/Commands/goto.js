import { InputManager } from '../../../../components/BuildingBlocks/CommandLine/CommandLine';
import { EditorCommand } from '../types';
import type { ITextEditor } from '../TextEditor.interface';

export class GotoCommand extends EditorCommand {

	inputManager: InputManager;
	dispatch;
	editor: ITextEditor;
	yargs;

	init(dispatch, inputManager: InputManager, editor: ITextEditor, yargs) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
		this.yargs = yargs;
	}

	yargsOptions(program){
		program.arguments('<line> [column]');
	}

	async start(program) {

		var editor = this.editor.getEditor();

		var line = 0;
		var column = 0;

		if (program.args.length > 0)
			line = parseInt(program.args[0]);

		if (program.args.length > 1)
			column = parseInt(program.args[1]);

		editor.goto(line, column);
		editor.focus();
	}

	description(){
		return "Go to the given line and column in the file"
	}

	nameAndAlias(): string[] {
		return ["goto", "g"];
	}
}
