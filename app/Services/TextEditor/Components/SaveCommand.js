import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import { textEditorActions } from '../textEditor.actions';
import TextEditor from './TextEditor';
import { EditorCommand } from './types';

export class SaveCommand extends EditorCommand {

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
			.usage("Usage: save [options]")
			.option('l', {
				alias : 'local',
				describe: 'if this option is present the file is saved locally',
				type: 'boolean', /* array | boolean | string */
				default: false,
				required:false
			})
			.option('f', {
				alias : 'file',
				describe: 'A filename to save to',
				type: 'string', /* array | boolean | string */
				default: undefined,
				required:false
			})
	}

	async selectFile(argPath,yargs) : string {
		this.inputManager.write('Filename to save');
		if (yargs.argv.l){
			var path = argPath;
			if (!argPath) {
				console.log("argPath",argPath);
				path = await this.editor.selectLocalFile();
			}
			return await this.inputManager.read(path, '>');
		} else {
			return await this.inputManager.read(argPath ? argPath : this.editor.getPath(), '>');
		}
	}

	async saveFile(path, yargs) : string {
		try {
			var saveRes = false;
			if (yargs.argv.l){
				// save file in local file system
				saveRes = await this.inputManager.dispatch(textEditorActions.localsave(path, this.editor.getValue()));
			} else {
				// save file in remote file system
				saveRes = await this.inputManager.dispatch(textEditorActions.save(path, this.editor.getValue()));
			}
			console.log('saveRes  = ', saveRes);
			this.inputManager.write(`FileSaved`, '');
		} catch (e) {
			console.log('error', e);
			this.inputManager.write(`Error saving the file`, '');
		}

	}

	async start(yargs) {

		var isLocal = yargs.argv.l;
		var path = yargs.argv.f;
		console.log("yargs.argv",yargs.argv);
		path = await this.selectFile(path, yargs);

		this.inputManager.write(`Saving file to ${isLocal ? "local" : "remote"} path:  ${path}`);
		var res = null;
		while (!res) {
			res = await this.inputManager.read('', 'Continue? (Y/N)>');
			if (isStrYES(res)) {
				await this.saveFile(path, yargs)
			} else if (isStrNO(res)) {
				//this.inputManager.write(``, '');
			} else {
				this.inputManager.write(`Type Y or N`, '');
				res = null;
			}
		}
	}

	nameAndAlias(): string[] {
		return ["save"];
	}
}

function isStrYES(str) {
	return str.toUpperCase() === 'Y' || str.toUpperCase() === 'YES';
}

function isStrNO(str) {
	return str.toUpperCase() === 'N' || str.toUpperCase() === 'NO';
}
