import { SSSHClient } from './SSSHClient';
import { sshClient } from '../../Services/utils';

let testOptions = {
    host : "localhost",
    port : 22,
    username : "fransebas",
    password : "abc"
};

test('send request', async () => {
  var server = new SSSHClient();
  var payload = 'data';
  var boolRes = await server.start();
  var res = await server.sendRequest('echo', payload);
  console.log('response : ' + res);
  expect(res).toBe(payload);
});


test('create connections before connection', async () => {
  return await new Promise(async (resolve, reject) => {
    var server = new SSSHClient();
    var payload = 'data';
    var i = 0;
    server.openChannel('echoConnection', async (data) => {
      if (i >= 100) {
        resolve();
        channel.end();
      }

      //await sleep(500);
      server.sendInChannel('echoConnection', payload).then();
      console.log('data : ' + data);

      i++;
    });

    var boolRes = await server.start();
    server.sendInChannel('echoConnection', payload).then();
  });
});

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


test('registerHost', async () => {
    let host = testOptions.host;
    let hashedKey = "9a033d63e1165445469b7e4546fb75e202eec1a5fc0fe57e303fef371c0c751d";
    let sshClient = new SSSHClient(testOptions);
    let pubKeys : string[] = await sshClient.getPublicKey();
    let isValid = false;
    for (let i = 0; i < pubKeys.length; i++) {
        let pubKey = pubKeys[i];
        try {
            await sshClient.registerHost(host, pubKey, hashedKey);
            isValid = true;
            break;
        } catch (e){

        }
    }
    expect(isValid).toBeTruly();
});
