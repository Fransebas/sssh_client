import {createStandardAction, server} from '../utils'
import {Constants} from "../../reducers/Utils";
import { sshClient } from '../utils';

export const manService = {
    getManPage: async (cmnd : string) => {
      return await sshClient.sendRequest('man', cmnd)
    }
};

export const manConstants = {
	DISPLAY : "DISPLAY",
	...Constants('MAN', [
        'GET_PAGE',
	])
};

export const manActions = {
    getManPage: createStandardAction(manService.getManPage, manConstants, "MAN_GET_PAGE", 'manpage')
};
