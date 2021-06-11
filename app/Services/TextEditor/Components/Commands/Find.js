import { InputManager } from '../../../../components/BuildingBlocks/CommandLine/CommandLine';
import { EditorCommand } from '../types';
import type { ITextEditor } from '../TextEditor.interface';

export class FindCommand extends EditorCommand {

	inputManager: InputManager;
	dispatch;
	editor : ITextEditor; // TextEditor
	yargs;

	init(dispatch, inputManager: InputManager, editor : ITextEditor, yargs) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
		this.yargs = yargs;
	}

	yargsOptions(program){
		program.arguments('[pattern]');
	}

	async start(program) {

		var editor = this.editor.getEditor();

		var pattern = "";

		if (program.args.length > 0)
			pattern = program.args[0];
		editor.find(pattern + "")
	}

	description(){
		return "Find the next match of the given pattern in the text"
	}

	nameAndAlias(): string[] {
		return ["find", "f"];
	}
}
