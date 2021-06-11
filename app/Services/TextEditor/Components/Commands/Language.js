import { InputManager } from '../../../../components/BuildingBlocks/CommandLine/CommandLine';
import { EditorCommand } from '../types';
import type { ITextEditor } from '../TextEditor.interface';

export class LanguageCommand extends EditorCommand {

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
		program.arguments('<language>');
	}

	async start(program) {

		let editor = this.editor.getEditor();

		let language = "";

		if (program.args.length === 1) {
			language = program.args[0];
			editor.setLanguage(language);
		} else {
			this.inputManager.write("No language provided in arguments")
		}

	}

	description(){
		return "Set the linter syntax for the given language"
	}

	nameAndAlias(): string[] {
		return ["language", "l", "lan"];
	}
}
