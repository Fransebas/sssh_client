import { sshClient } from './../utils';



export const processStatusService = {
	getProcess: async () => {
		var res = await sshClient.sendRequest(`psaux`, '');
		return JSON.parse(res);
	}
};
