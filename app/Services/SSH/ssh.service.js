import { sftpClient} from './../utils';
import { sshClient} from './../utils';

export const sshService = {
  startConnection: async (options) => {
    console.log("options",options);
    await sshClient.startClient(options);
    await sftpClient.start();

    console.log("sending request");
    try {
      await sshClient.sendRequest("session", "1234");
    } catch (e) {
      console.log("e", e)
    }
    console.log("request sended");

    return true;
  }
};



export class User {
  ID; //string
  constructor(obj) {
    obj && Object.assign(this, obj);
  }
}
