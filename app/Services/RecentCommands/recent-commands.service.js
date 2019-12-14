import {Command} from './Models/Command'

export const rCommandsService = {
    gettingCommands: (data : string) => {
        var commands = JSON.parse(data);
        commands.map(a => new Command(a));
        return commands;
    }
};


