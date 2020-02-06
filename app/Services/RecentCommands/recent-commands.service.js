import {Command} from './Models/Command'
import fs from 'fs';
import recentCommands from '../RecentCommands'
import { FilesManager } from '../../NonReduxServices/DirectoriesManager/FilesManager';


export const rCommandsService = {
    gettingCommands: (data : string) => {
        var commands = JSON.parse(data);
        commands.map(a => new Command(a));
        return commands;
    },
	getLocalCommand : async () => {
		return await commandsDatabase.getCommands();
	},
	saveLocalCommand : async (command : string) => {
		return await commandsDatabase.addCommand(command);
	},
	deleteLocalCommand : async (id : number) => {
		return await commandsDatabase.removeCommand(id);
	}
};


interface LocalCommand {
	id : number;
	command : string;
	createdOn : number;
}

interface CommandList {
	commands : LocalCommand[];
}

class CommandsDatabase {
	path : string;
	commands : LocalCommand[];
	constructor(path){
		this.path = path;
	}

	getCommands() : Promise<CommandList> {
		return new Promise((resolve, reject) => {
			fs.readFile(this.path, {encoding: 'utf-8', flag : "a+"}, (err,data) => {
				if (err){
					reject(err);
					return;
				}
				var jsonData;
				if (data === "" || data === null || data === undefined)
					jsonData = { commandList : []};
				else
					jsonData = JSON.parse(data);
				this.commands = jsonData['commandList'];
				resolve(this.commands);
			});
		});
	}

	async addCommand(command : string): Promise<CommandList>{
		if (!this.commands)
			this.commands = await this.getCommands();
		this.commands.push({
			id : this.commands.length,
			command,
			createdOn : new Date().getMilliseconds()
		});
		await this.save();
		return this.commands;
	}

	async removeCommand(id : number) : Promise<CommandList> {
		if (!this.commands)
			this.commands = await this.getCommands();
		this.commands = this.commands.filter(c => c.id !== id);
		await this.save();
		return this.commands;
	}

	save() : Promise<void> {
		this.commands.forEach((c,i) => {
			c.id = i;
		});
		return new Promise((resolve, reject) => {
			fs.writeFile(this.path, JSON.stringify({ commandList : this.commands }), (err) => {
				if (err) {
					reject(err);
					return;
				}
				resolve();
			});
		});
	}
}

const commandsDatabase = new CommandsDatabase(new FilesManager().variableFolder("recentCommands"));

