import { textEditorActions } from './textEditor.actions';
import { textEditorCommandsConstants } from './textEditor.constants';

const service = {
	name: 'textEditor',
	reducer: null,
	constants: textEditorCommandsConstants,
	actions: textEditorActions,
	initialState: initialState
};

export default service;



class TECommands{

	abc(){
		var command = input(); // promise
		if (command === "save"){
			write("(^C to cancel) Introduce path to save file: " + path); // dispatch
			var path = input();
			var res;
			while (!res){
				write("Continue? (Y/N): ");
				res = input();
				if (isYes(res)) {
					write("Saving file");
					var r = save(path); // dispatch
					if (succes(r)){
						write("File saved!");
						break;
					} else {
						write("Error saving file!");
						break;
					}
				} else if (isNo(res)) {
					res = "NO";
				} else {
					write("Please write (Y/N)");
					break;
				}
			}
		} else {
			write("Command " + command + " not found")
		}
	}
}
