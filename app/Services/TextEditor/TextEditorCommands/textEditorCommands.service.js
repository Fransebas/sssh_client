import { sftpClient } from '../utils';
import {editors} from './TextEditorService/TextEditorService'

export const textEditorCommandsService = {
	open : async (remotePath: string) => {
		var text = await sftpClient.read(remotePath);
		editors.setValue(text);
		return remotePath;
	},
	save : async (remotePath: string, text: string) => {
		await sftpClient.write(remotePath, text);
		return "";
	},
	savelocal : async (localPath: string, text: string) => {
		return new Promise((resolve, reject) => {
			fs.writeFile(localPath, text, function(err) {
				if(err) {
					return reject(err);
				}
				resolve();
			});
		});
	},
};
