test('ssh http connection', () => {
  var http = require('http');

  var HTTPAgent = require('ssh2').HTTPAgent;
  var Client = require('ssh2').Client;

  var ssh_config = {
    host: 'localhost',
    port: 2222,
    username: 'testuser',
    password: 'tiger'
  };

  var agent = new HTTPAgent(ssh_config);
  http.get({
    host: 'localhost',
    port: 2000,
    agent,
    headers: { Connection: 'close' }
  }, (res) => {
    console.log(res.statusCode);
    console.dir(res.headers);
    console.log('res', res);
    res.resume();
  });
});


test('ssh connection', async () => {
  return await new Promise((resolve, reject) => {
    var Client = require('ssh2').Client;

    var conn = Client();

    var ssh_config = {
      host: 'localhost',
      port: 2222,
      username: 'testuser',
      password: 'tiger'
    };


    conn.on('ready', () => {
      console.log('Client :: ready');
      conn.exec('sup brutha', (err, stream) => {
        console.log('on exec');
        if (err) throw err;
        stream.on('close', (code, signal) => {
          console.log('Stream :: close :: code: ' + code + ', signal: ' + signal);
          conn.end();
          reject();
        }).on('data', (data) => {
          console.log('STDOUT: ' + data);
          resolve();
        }).stderr.on('data', (data) => {
          console.log('STDERR: ' + data);
          resolve();
        });
      });
    }).connect(ssh_config);
  });
});


test('trying stuff', async () => {
  return await new Promise((resolve, reject) => {
    var Client = require('ssh2').Client;

    var conn = Client();

    var ssh_config = {
      host: 'localhost',
      port: 2222,
      username: 'testuser',
      password: 'tiger'
    };


    var xmlhello = '<?xml version="1.0" encoding="UTF-8"?>' +
      '<hello xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">' +
      '    <capabilities>' +
      '		<capability>urn:ietf:params:netconf:base:1.0</capability>' +
      '	</capabilities>' +
      '</hello>]]>]]>';


    conn.on('ready', () => {
      console.log('Client :: ready');
      conn.subsys('netconf', (err, stream) => {
        console.log('on exec');
        if (err) throw reject(err);
        stream.on('data', (data) => {
          console.log('a' + data);
          resolve(data);
        });


      });
    }).connect(ssh_config);


  });
});


test('testing ssh socket', async () => {
  return await new Promise((resolve, reject) => {
    var Client = require('ssh2').Client;

    var conn = Client();

    var ssh_config = {
      host: 'localhost',
      port: 2222,
      username: 'testuser',
      password: 'tiger'
    };


    conn.on('ready', () => {
      console.log('Client :: ready');
      conn.subsys('caca', (err, channel) => {
        console.log('on exec');
        if (err) throw reject(err);
        channel.on('data', (data) => {
          console.log('data' + data);
          channel.write('echo99');
          //if (data != 'ack')
          //  resolve(data);
        });
        channel.write('echo');


      });
    }).connect(ssh_config);


  });
});


test('get session', async () => {
  return await new Promise((resolve, reject) => {
    var Client = require('ssh2').Client;

    var conn = Client();

    var ssh_config = {
      host: 'localhost',
      port: 2222,
      username: 'testuser',
      password: 'tiger'
    };


    conn.on('ready', () => {
      console.log('Client :: ready');
      conn.shell((err, channel) => {
        if (err) throw reject(err);
        channel.on('data', (data) => {
          console.log('data1:' + data);
        }).write('sessionid');
      });
      conn.shell((err, channel) => {
        if (err) throw reject(err);
        channel.on('data', (data) => {
          console.log('data2:' + data);
          resolve();
        }).write('sessionid');
      });
    }).connect(ssh_config);


  });
});
