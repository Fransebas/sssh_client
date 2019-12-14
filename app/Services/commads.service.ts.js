import {createStandardAction, server} from './utils';
import {Constants} from "../reducers/Utils";
import { sshClient } from './utils';


const readFoldersCommand = (file) =>  `ls ${file} | xargs readlink -f`;
const getCurrentFolder = 'readlink -f .';
const goToFolder = (file) => `cd ${file} && ${getCurrentFolder}`;
const goToFolderf = (file) => `find ${file} -maxdepth 1 | xargs file`;

export const commandsService = {
    getFiles: async (rootFile) => {
      var folders = await sshClient.sendRequest('exec', goToFolderf(rootFile.path));
      folders = folders.split("\n");
      rootFile.setSubFolders(folders);
      return rootFile;
    }
};

export const commandsConstants = Constants('COMMANDS', [
    'GET_FILE',
]);

export const commandsActions = {
    getFiles: createStandardAction(commandsService.getFiles, commandsConstants, "COMMANDS_GET_FILE", 'rootFile')
};
