import { InputManager } from '../../../../components/BuildingBlocks/CommandLine/CommandLine';
import { textEditorActions } from '../../textEditor.actions';
import { EditorCommand } from '../types';
import type { ITextEditor } from '../TextEditor.interface';

export class SaveCommand extends EditorCommand {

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

	yargsOptions(program) {
		program.arguments('[(remote/local)path]');
		program.option('-l, --local', 'if this option is present the file is saved locally');
		// .option('-f, --fileName', {
		// 	alias : 'file',
		// 	describe: 'A filename to save to',
		// 	type: 'string', /* array | boolean | string */
		// 	default: undefined,
		// 	required:false
		// })
	}

	async selectFile(argPath, program): string {
		this.inputManager.write('Filename to save');
		if (program.local) {
			var path = argPath;
			if (!argPath) {
				console.log('argPath', argPath);
				path = await this.editor.selectLocalFile();
			}
			return await this.inputManager.read(path, '>');
		} else {
			return await this.inputManager.read(argPath ? argPath : this.editor.getPath(), '>');
		}
	}

	async saveFile(path, program): string {
		try {
			var saveRes = false;
			if (program.local) {
				// save file in local file system
				saveRes = await this.inputManager.dispatch(textEditorActions.localsave(path, this.editor.getValue()));
			} else {
				// save file in remote file system
				saveRes = await this.inputManager.dispatch(textEditorActions.save(path, this.editor.getValue()));
			}
			console.log('saveRes  = ', saveRes);
			this.inputManager.write(`FileSaved`);
		} catch (e) {
			console.log('error', e);
			this.inputManager.write(`Error saving the file`);
		}

	}

	async start(program) {

		var isLocal = program.local;
		var path = program.args.length < 1 ? null : program.args[0];

		path = await this.selectFile(path, program);

		this.inputManager.write(`Saving file to ${isLocal ? 'local' : 'remote'} path:  ${path}`);
		var res = null;
		while (!res) {
			res = await this.inputManager.read('', 'Continue? (Y/N)>');
			if (isStrYES(res)) {
				await this.saveFile(path, program);
			} else if (isStrNO(res)) {
				//this.inputManager.write(``, '');
			} else {
				this.inputManager.write(`Type Y or N`);
				res = null;
			}
		}
	}

	nameAndAlias(): string[] {
		return ['save'];
	}

	description(){
		return "Save a file in the remote computer or in the local system";
	}
}

function isStrYES(str) {
	return str.toUpperCase() === 'Y' || str.toUpperCase() === 'YES';
}

function isStrNO(str) {
	return str.toUpperCase() === 'N' || str.toUpperCase() === 'NO';
}
