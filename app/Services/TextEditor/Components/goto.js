import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import TextEditor from './TextEditor';
import { EditorCommand } from './types';

export class GotoCommand extends EditorCommand {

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
			.usage("Usage: goto <line> [column]")
	}

	async start(yargs) {

		console.log("yargs.argv",yargs.argv);
		var editor = this.editor.getEditor();

		var line = 0;
		var column = 0;

		if (yargs.argv._.length > 1)
			line = yargs.argv._[1];

		if (yargs.argv._.length > 2)
			column = yargs.argv._[2];

		editor.goto(line, column);
		editor.focus();
	}

	nameAndAlias(): string[] {
		return ["goto", "g"];
	}
}
