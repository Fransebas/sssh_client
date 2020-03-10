import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import TextEditor from './TextEditor';

import TextEditorModule from '../../TextEditor';
import { EditorCommand } from './types';
import { globalAPI } from '../../../NonReduxServices/API/API';

async function showHelp(yargs) {
	return new Promise((resolve, reject) => yargs.outputHelp(s => resolve(s)));
}

export class HelpCommand extends EditorCommand {
	dispatch;
	inputManager;
	editor;

	commands;

	constructor(commands) {
		super();
		this.commands = commands;
	}

	init(dispatch, inputManager: InputManager, editor: TextEditor) {
		this.dispatch = dispatch;
		this.inputManager = inputManager;
		this.editor = editor;
	}

	commandName(): string {
		return 'help';
	}

	yargsOptions(program) {
		program.arguments("[command]");


		//.help('Show this help message')
	}

	async start(programs) {
		console.log("programs.args",programs.args);
		if (programs.args.length < 1) {
			var s = "Command List: \n";

			this.commands.forEach((command: EditorCommand) => {
				//command.yargsOptions(yargs);
				var name = command.nameAndAlias()[0];
				s += "    " + name + ": " + command.description() + "\n";
			});

			s += "\n";
			console.log("hi 1");
			var r = await showHelp(programs);
			globalAPI.sendMessage(TextEditorModule.foreignModuleConstants.MAN.DISPLAY, s + r, this.dispatch);
		} else {
			console.log("aaaaa");
			var commandName = programs.args[0];
			var command = null;
			this.commands.forEach((c: EditorCommand) => {
				if (c.nameAndAlias()[0] === commandName)
					command = c;
			});

			if (!command){
				this.inputManager.write("Command " + commandName + " not found");
				return;
			}

			console.log("bbbb");

			const commander = require('commander');
			const program = new commander.Command();

			program.on('--help', function(){
				console.log("what?");
			});
			program.exitOverride((e) => {
				this.inputManager.write(e.message);
			});

			program.helpOption("-", ' ');
			command.yargsOptions(program);
			program.description(command.description());

			console.log("11111");

			//program.parse([]);
			var r = await showHelp(program);
			console.log("22222");
			globalAPI.sendMessage(TextEditorModule.foreignModuleConstants.MAN.DISPLAY, r, this.dispatch);
		}
	}

	nameAndAlias(): string[] {
		return ["help", "man"];
	}

	description(){
		return "Show this message"
	}
}
