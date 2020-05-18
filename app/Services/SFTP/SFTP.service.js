import { sftpClient } from '../utils';

export const filesService = {
	// faster method but without the full info
	getRawFiles: async (path) => {
		console.log("!!!!!!!!!getRawFiles");
		if (path[path.length - 1] !== '/') {
			path += '/';
		}
		var files = await sftpClient.ls(path);

		files = files.sort((a, b) => {
			return (a.filename + '').localeCompare(b.filename);
		});

		var fileRes = files.map((f) => {
			return {
				name: f.filename,
				fabsolutePath: path + f.filename,
				isRaw : true
			};
		});
		return { files: fileRes, path, nextStack: null };
	},
	getFiles: async (path) => {
		if (path[path.length - 1] !== '/') {
			path += '/';
		}
		var files = await sftpClient.ls(path);

		files = files.sort((a, b) => {
			return (a.filename + '').localeCompare(b.filename);
		});

		var fileRes = [];
		for (let i = 0; i < files.length; i++) {
			try {
				var file = files[i];
				var info = await filesService.getFileInfo(path + file.filename);
				fileRes.push({
					name: file.filename,
					absolutePath: path + file.filename,
					isRaw : false,
					...info
				});
			} catch (e) {
				console.log({ file, e });
			}
		}
		return { files: fileRes, path, nextStack: null };
	},
	getFileInfo: async (path) => {
		console.log("path", path);
		return await sftpClient.info(path);
	},
	scpDownload: async (remotePath, localPath, step?: (percentage: number) => void) => {
		await sftpClient.download(remotePath, localPath, step);
		return true;
	},
	scpUpload: async (localPath, remotePath, step?: (percentage: number) => void) => {
		await sftpClient.upload(localPath, remotePath, step);
		return true;
	}
};
