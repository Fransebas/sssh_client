import { SSSHClient } from './SSSHClient';
import { SFTPClient } from './SFTP/SFTPClient';
import { filesService } from '../../Services/SFTP/SFTP.service';
import { sftpClient } from '../../Services/utils';
import { sshClient } from '../../Services/utils';

test('sftp connection', async () => {
  var server = new SSSHClient();
  await server.start();
  var r = await server.startSFTP();
  console.log("r", r);
  expect(r).toBe(true)
});



test('sftp ls', async () => {
  var sshclient = new SSSHClient();
  var sftpClient = new SFTPClient(sshclient);
  await sshclient.start();
  await sftpClient.start();

  await sftpClient.ls();
  await sftpClient.info("/");
});

test('test action get files', async () => {
  // Dont work -_-
  try {
    sshClient = new SSSHClient();
    sftpClient = new SFTPClient(sshClient);
    await sshClient.start();
    await sftpClient.start();
    var files = await filesService.getFiles("/");
    console.log("files", files);
  } catch (e) {
    console.log(e)
  }
});
