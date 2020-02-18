import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import TextEditor from './TextEditor';
import { EditorCommand } from './types';

export class ReplaceCommand extends EditorCommand {

	inputManager: InputManager;
	dispatch;
	editor: TextEditor;
	yargs;

	init(dispatch, inputManager: InputManager, editor: TextEditor, yargs) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
		this.yargs = yargs;
	}

	yargsOptions(yargs){
		return yargs
			.usage("Usage: replace [regex]")
	}

	async start(yargs) {

		console.log("yargs.argv",yargs.argv);
		var editor = this.editor.getEditor();

		var pattern = "";

		if (yargs.argv._.length > 1)
			pattern = yargs.argv._[1];
		editor.replace(pattern + "")
	}

	nameAndAlias(): string[] {
		return ["replace", "r"];
	}
}
