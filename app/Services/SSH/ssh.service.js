import { sftpClient} from './../utils';
import { sshClient} from './../utils';

export const sshService = {
  startConnection: async (options) => {
    console.log("options",options);
    await sshClient.startClient(options);
    await sftpClient.start();
    return true;
  }
};



export class User {
  ID; //string
  constructor(obj) {
    obj && Object.assign(this, obj);
  }
}
