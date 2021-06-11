import { InputManager } from '../../../../components/BuildingBlocks/CommandLine/CommandLine';
import { EditorCommand } from '../types';
import type { ITextEditor } from '../TextEditor.interface';

export class ReplaceCommand extends EditorCommand {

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
		return program.arguments("[regex]")
	}

	async start(program) {
		var editor = this.editor.getEditor();

		var pattern = "";

		if (program.args.length > 0)
			pattern = program.args[0];
		editor.replace(pattern + "")
	}

	description(){
		return "Find the next match of the given pattern in the text and opens the replace UI"
	}

	nameAndAlias(): string[] {
		return ["replace", "r"];
	}
}
