import { SSSHClient } from './SSSHClient';

test('send request', async () => {
  var server = new SSSHClient();
  var payload = 'data';
  var boolRes = await server.start();
  var res = await server.sendRequest('echo', payload);
  console.log('response : ' + res);
  expect(res).toBe(payload);
});


test('open channel', async () => {
  return await new Promise(async (resolve, reject) => {
    var server = new SSSHClient();
    var payload = 'data';
    var boolRes = await server.start();
    var i = 0;
    var channel = await server.openChannel('echoConnection', async (data) => {
      if (i >= 100) {
        resolve();
        channel.end();
      }

      await sleep(500);
      channel.write('echo');
      console.log('data : ' + data);

      i++;
    });
    channel.write('echo');
  });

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
