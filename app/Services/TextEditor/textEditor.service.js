import { sftpClient } from '../utils';
import {editors} from './TextEditorService/TextEditorService';
import * as fs from 'fs';

export const textEditorService = {
	open : async (remotePath: string) => {
		var text = await sftpClient.read(remotePath);
		editors.setValue(text);
		var parts = remotePath.split(".");
		editors.setLanguage(parts[parts.length - 1]);
		return remotePath;
	},
	save : async (remotePath: string, text: string) => {
		await sftpClient.write(remotePath, text);
		return remotePath;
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
