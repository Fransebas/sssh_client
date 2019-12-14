import axios from 'axios';
import {createStandardAction} from './../utils';
import {Constants} from "../../reducers/Utils";

import { sshClient } from './../utils';
import { createSSSHAction } from '../utils';

const server = axios.create({
    baseURL: "http://localhost:2000/",
});

server.interceptors.response.use(response => {
    // Check internal response object for errors
    if (response.status !== 200) {
        // Reject unsuccessful promises
        return Promise.reject(response.data);
    }
    // Pass internal response object
    return response.data;
});

export const commandsListService = {
    getCommands: async () => {
      var res = await sshClient.sendRequest(`commandlist`, "");
      return JSON.parse(res);
      // return server.get(`commandlist`)
      //   .then(commands => {
      //     return commands;
      //   }).catch(error => {
      //     return Promise.reject(error);
      //   });
    }
};

export const commandsListConstants = Constants('CMND_LIST', [
    'GET',
]);

export const commandListActions = {
    getCommands: createStandardAction(commandsListService.getCommands, commandsListConstants, "CMND_LIST_GET", 'commands')
};

export class Command {
    Cmnd; //string
    constructor(obj){
        obj && Object.assign(this,obj);
    }
}

