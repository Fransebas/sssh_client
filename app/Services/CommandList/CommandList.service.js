import axios from 'axios';
import {createStandardAction} from './../utils';
import {Constants} from "../../reducers/Utils";

import { sshClient } from './../utils';
import { createSSSHAction } from '../utils';
import fs from "fs";
import { FilesManager } from '../../NonReduxServices/DirectoriesManager/FilesManager';
import { rCommandsService } from '../RecentCommands/recent-commands.service';
import { recentCommandsConstants } from '../RecentCommands/recent-commands.constants';


export const commandsListService = {
    getCommands: async () => {
      var res = await sshClient.sendRequest(`commandlist`, "");
      return JSON.parse(res);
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

export const commandsListConstants = Constants('CMND_LIST', [
    'GET',
	'GET_LOCAL_COMMAND',
	'SAVE_LOCAL_COMMAND',
	'DELETE_LOCAL_COMMAND',
]);

export const commandListActions = {
    getCommands: createStandardAction(commandsListService.getCommands, commandsListConstants, "CMND_LIST_GET", 'commands'),
	getLocalCommand: createStandardAction(commandsListService.getLocalCommand, commandsListConstants, 'CMND_LIST_GET_LOCAL_COMMAND', 'localCommands'),
	saveLocalCommand: createStandardAction(commandsListService.saveLocalCommand, commandsListConstants, 'CMND_LIST_SAVE_LOCAL_COMMAND', 'localCommands'),
	deleteLocalCommand: createStandardAction(commandsListService.deleteLocalCommand, commandsListConstants, 'CMND_LIST_DELETE_LOCAL_COMMAND', 'localCommands')

};

export class Command {
    Cmnd; //string
    constructor(obj){
        obj && Object.assign(this,obj);
    }
}

interface LocalCommand {
	id : number;
	command : string;
	createdOn : number;
}

interface CommandList {
	commands : LocalCommand[];
}


class CommandListDatabase {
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

const commandsDatabase = new CommandListDatabase(new FilesManager().variableFolder("commandList"));
