import { sftpClient } from '../utils';

export const filesService = {
  getFiles: async (path) => {
    if (path[path.length -1] !== "/"){
      path += "/"
    }
    var files = await sftpClient.ls(path);
    var fileRes = [];
    for (let i = 0; i < files.length; i++) {
      var file = files[i];
      var info = await filesService.getFileInfo(path + file.filename);
      fileRes.push({
        name: file.filename,
        absolutePath: path + file.filename,
        ...info
      })
    }
    return { files : fileRes, path, nextStack : null };
  },
  getFileInfo : async (path) => {
    var res = await sftpClient.info(path);
    return {
      isDirectory : res.isDirectory(),
      isFile : res.isFile(),
      isSymbolicLink : res.isSymbolicLink()
    };
  },
  scpDownload : async (remotePath, localPath, step?: (percentage : number) => void) => {
    await sftpClient.dowload(remotePath, localPath, step);
    return true
  },
  scpUpload : async (localPath, remotePath, step?: (percentage : number) => void) => {
    await sftpClient.upload(localPath, remotePath, step);
    return true
  },
};
