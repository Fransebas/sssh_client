import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import TextEditor from './TextEditor';
import { EditorCommand } from './types';

export class FindCommand extends EditorCommand {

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

	yargsOptions(program){
		program.arguments('[pattern]');
	}

	async start(program) {

		var editor = this.editor.getEditor();

		var pattern = "";

		console.log("program.args",program.args);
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
