import { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';

export class EditorCommand {

	yargs;

	init(dispatch, inputManager: InputManager, editor: TextEditor){
		throw "init not implemented";
	}

	yargsOptions(yargs){
		return yargs
			.alias(this.commandName())
			.help("yargs not defined");
	}

	/** Return the name of the command
	 * */
	commandName() : string{
		throw "No name for command provided";
	}

	async start(yargs){
		throw "start not implemented";
	}

	description(){
		return "Description not added"
	}

	nameAndAlias(): string[] {
		throw "nameAndAlias";
	}
}
