// Wrapper for SSSHClient to manage the SFTP
// This class if for more order
import { SSSHClient } from '../SSSHClient';

export class SFTPClient {
  ssshClient: SSSHClient;
  isConnected: boolean;
  sftp;

  constructor(ssshClient: SSSHClient) {
    this.ssshClient = ssshClient;
  }

  async start(): Promise<boolean> {
    if (!this.ssshClient.isConnected())
      throw 'ssshClient hasn\'t been started';
    if (!this.ssshClient)
      throw 'ssshClient is null';
    this.sftp = await this.ssshClient.startSFTP();
    if (this.sftp)
      return true;
    return false;
  }

  dowload(remotePath : string, localPath : string){
    return new Promise((resolve, reject) => {
      this.sftp.fastGet(remotePath, localPath, (err) => {
        if (err)
          reject(err);
        else
          resolve();
      })
    });
  }

  upload(localPath : string, remotePath : string){
    return new Promise((resolve, reject) => {
      this.sftp.fastPut(localPath, remotePath, (err) => {
        if (err)
          reject(err);
        else
          resolve();
      })
    });
  }


  ls(path) {
    return new Promise((resolve, reject) => {
      this.sftp.readdir(path, (err, data) => {
        if (err) {
          console.log("ERROR", err);
          reject(err);
        }
        resolve(data);
      });
    });
  }

  info(path) {
    return new Promise((resolve, reject) => {
      this.sftp.stat(path, (err, data) => {
        if (err)
          reject(err);
        resolve(data);
      });
    });
  }


}
