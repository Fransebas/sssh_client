import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import { textEditorActions } from '../textEditor.actions';
import TextEditor from './TextEditor';

export class SaveCommand {

	inputManager: InputManager;
	dispatch;
	editor: TextEditor;

	constructor(dispatch, inputManager: InputManager, editor: TextEditor) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
	}

	async start() {
		this.inputManager.write('Filename to save', this.editor.getPath(), ':');
		var path = await this.inputManager.nextInput();

		this.inputManager.write(`Saving file to ${path}`, '', 'Continue? (Y/N):');
		var res = null;
		while (!res) {
			res = await this.inputManager.nextInput();
			if (isStrYES(res)) {
				try {
					var saveRes = await this.inputManager.dispatch(textEditorActions.save(path, this.editor.getValue()));
					console.log('saveRes  = ', saveRes);
					this.inputManager.write(`FileSaved`, '');
				} catch (e) {
					console.log('error', e);
					this.inputManager.write(`Error saving the file`, '');
				}
			} else if (isStrNO(res)) {
				this.inputManager.write(``, '');
			} else {
				this.inputManager.write(`Type Y or N`, '');
				res = null;
			}
		}
	}
}

function isStrYES(str) {
	return str.toUpperCase() === 'Y' || str.toUpperCase() === 'YES';
}

function isStrNO(str) {
	return str.toUpperCase() === 'N' || str.toUpperCase() === 'NO';
}
