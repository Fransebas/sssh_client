import {createStandardAction, server} from '../utils'
import {Constants} from "../../reducers/Utils";
import { sshClient } from '../utils';

export const manService = {
    getManPage: async (cmnd) => {
      return await sshClient.sendRequest('man', cmnd)
      // return server.post(`man`, cmnd)
      //   .then(manpage => {
      //     return manpage;
      //   }).catch(error => {
      //     return Promise.reject(error);
      //   });
    }
};

export const manConstants = Constants('MAN', [
    'GET_PAGE',
]);

export const manActions = {
    getManPage: createStandardAction(manService.getManPage, manConstants, "MAN_GET_PAGE", 'manpage')
};
