import { sftpClient, sshClient } from '../utils';

function processFileInfo(info: string): string {
	let lines = info.split('\n');
	let res = [];
	for (let i = 0; i < lines.length; i++) {
		let line = lines[i];
		let parts = line.split("://:");
		res.push({
			absolutePath : parts[0].substr(1,parts[0].length-2),
			isDirectory: parts[1] === "directory",
			isFile: parts[1] !== "directory",
		})
	}
	return res;
}

function getFileInfo(filename, filesInfo : []) {
	for (let i = 0; i < filesInfo.length; i++) {
		if (filesInfo[i].absolutePath === filename){
			return filesInfo[i];
		}
	}
}

export const filesService = {
	// faster method but without the full info
	getRawFiles: async (path) => {
		console.log('15151515151515151');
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
				isRaw: true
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

		var filesInfoRaw = await sshClient.sendRequest('exec.once', `command -v /usr/local/bin/gstat >/dev/null 2>&1 && /usr/local/bin/gstat --printf="%N://:%F\\\\n" "${path}"* "${path}".* || stat --printf="%N://:%F\\n" "${path}"* "${path}".*`);
		console.log('files res', processFileInfo(filesInfoRaw));
		let filesInfo = processFileInfo(filesInfoRaw);

		var fileRes = [];
		for (let i = 0; i < files.length; i++) {
			try {
				var file = files[i];
				var info = await getFileInfo(path + file.filename, filesInfo);
				fileRes.push({
					name: file.filename,
					absolutePath: path + file.filename,
					isRaw: false,
					...info
				});
			} catch (e) {
				console.log({ file, e });
			}
		}
		return { files: fileRes, path, nextStack: null };
	},
	getFileInfo: async (path) => {
		console.log('path', path);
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
