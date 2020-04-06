import { sshClient } from '../utils';
export const globalVariablesService ={
  getVars : async () => {
    let data = await sshClient.sendRequest("globalVars", "");
    return JSON.parse(data);
  },
  setVar : async (name, value) => {
    await sshClient.sendRequest("setVar", JSON.stringify({name, value}));
    return "ok";
  }
};
