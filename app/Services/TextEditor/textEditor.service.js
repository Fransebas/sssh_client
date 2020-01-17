import { sftpClient } from '../utils';
import {editors} from './TextEditorService/TextEditorService'

export const textEditorService = {
	open : async (remotePath: string) => {
		var text = await sftpClient.read(remotePath);
		editors.setValue(text);
		return remotePath;
	},
	save : async (remotePath: string, text: string) => {
		await sftpClient.write(remotePath, text);
		return remotePath;
	}
};
