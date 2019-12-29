import { Client } from 'ssh2';
import { PackageAssembler } from './PackageAssembler/PackageAssembler';
import { Server } from '../../Models/Server';
import { SSHConfig } from '../../Models/SSHConfig';

var util = require('util');

// interface SSSHClient {
//   startSFTP(): Promise<any>
//
//   start(): Promise<boolean>
//
//   sendRequest(tag: string, payload: string): Promise<T>
//
//   openChannel(tag: string, f: (string) => void): Promise<any>
//
//   sendInChannel(tag: string, data: string)
// }

// Currently it will only support one session, but this will easy the use of multiple
export class MultiSessionSSSHCLient  {
  ssshClient : SSSHClient;

  constructor(){   }

  startClient(server : Server){
    console.log("abc", SSHConfig.FromServer(server));
    this.ssshClient = new SSSHClient(SSHConfig.FromServer(server));
    return this.ssshClient.start();
  }

  startSFTP(): Promise<any> {
    return this.ssshClient.startSFTP();
  }

  start(): Promise<boolean> {
    return this.ssshClient.start();
  }

  // Send a request, trying to emulate http request
  sendRequest(tag: string, payload: string): Promise<T> {
    if (payload == null)
      payload = "";
    return this.ssshClient.sendRequest(tag, payload);
  }

  isConnected(){
    return this.ssshClient.isConnected;
  }


  // Opens a communication channel with the server,
  // If the connection isn't stablished it stores the information to later initialization
  // the tag is the desired action we want to call in the server
  async openChannel(tag: string, f: (string) => void): Promise<any> {
    return this.ssshClient.openChannel(tag, f);
  }

  // Send message through channel
  sendInChannel(tag: string, data: string) {
    return this.ssshClient.sendInChannel(tag, data);
  }

}

export class SSSHClient {
  // TODO: handle errors


  conn: Client;
  config;
  isConnected: boolean;

  channels: {} = {};


  pendingConnections = [];

  packageAssembler: PackageAssembler = new PackageAssembler();

  _setDefaults(options){
    if (! options.port)
      options.port = 2222;
    if (! options.host)
      options.host = "localhost";

    // options['authHandler'] = (methodsLeft : string[], partialSuccess : boolean, callback) => {
    //   console.log("methodsLeft",methodsLeft);
    //   if (methodsLeft == null) {
    //     callback('none');
    //   }
    //   else if (methodsLeft.includes('none')){
    //     callback('none');
    //   }
    //   else if (methodsLeft.includes('publickey')){
    //     callback('publickey')
    //   }
    //   else if (methodsLeft.includes('password')){
    //     callback('password')
    //   }
    //   else if (methodsLeft.includes('password')){
    //     callback('password')
    //   }
    //   else if (methodsLeft.includes('agent')){
    //     callback('agent')
    //   }
    //   else if (methodsLeft.includes('keyboard-interactive')){
    //     callback('keyboard-interactive')
    //   }
    //   else if (methodsLeft.includes('keyboard-interactive')){
    //     callback('hostbased')
    //   } else {
    //     callback(false)
    //   }
    // };

    console.log("options",options);

    return options;
  }

  constructor(options) {
    console.log(options);
    this.conn = Client();
    this.ssh_config = this._setDefaults(options);
  }


  startSFTP(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.conn.sftp((err, sftp) => {
        console.log('sfto', sftp);
        if (err) {
          console.log('err', err);
          resolve(null);
        }
        resolve(sftp);
      });
    });
  }

  start(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.conn.connect(this.ssh_config);
      this.conn.on('ready', async () => {
        this.isConnected = true;

        // TODO: there can be async problems with the function bellow
        await this._createPendingConnections();
        resolve(this.isConnected);
      });
    });
  }

  // Send a request, trying to emulate http request
  sendRequest(tag: string, payload: string): Promise<T> {
    while (!this.isConnected) {}
    return new Promise((resolve, reject) => {
      // Here we can use any type of call, they are ignored in the server
      // i.e. shell, exec, etc..
      // but I'm going to use sell because only receives one argument namely the function
      this.conn.exec(tag, (err, channel) => {
        console.log("channel created", { err, channel });
        channel.on('data', (data) => {
          //console.log("message  recieved", { tag, data });
          const encoder = new util.TextDecoder();
          data = encoder.decode(data);
          this.packageAssembler.addPackage(JSON.parse(data), resolve);
        }).write(payload);
        // the tag represent the action we want to activate on the server
      });
    });
  }

  // returns the channel to make subsequent write calls and send data
  // the tag is the desired action we want to call in the server
  _openChannel(tag: string, f: (string) => void) {
    // TODO: handle errors
    let received = false;
    return new Promise((resolve, reject) => {
      this.conn.exec(tag, (err, channel) => {
        console.log("chanel open", { err, channel })
        channel.on('data', (data) => {
          const encoder = new util.TextDecoder();
          data = encoder.decode(data);
          this.packageAssembler.addPackage(JSON.parse(data), f);
          if (!received) {
            received = true;
            resolve(received);
          }
        });
        // the tag represent the action we want to activate on the server
        this.channels[tag] = channel;
      });
    });
  }


  // Opens a communication channel with the server,
  // If the connection isn't stablished it stores the information to later initialization
  // the tag is the desired action we want to call in the server
  async openChannel(tag: string, f: (string) => void): Promise<any> {

    if (tag in this.channels)
      return;
    // If we haven't establish a connection, store the request for later initialization
    // else just do the connection
    if (this.isConnected) {
      await this._openChannel(tag, f);
    } else {
      this.pendingConnections.push({ tag, f });
    }
  }


  // Creates all channels that were waiting
  async _createPendingConnections() {
    // we could make all this in an async manner but for simplicity
    // we will make them one after the other
    // regardless this is not a big optimization because under normal conditions
    // this should only happen onece and shouldn't take more than 2 seconds
    for (let i = 0; i < this.pendingConnections.length; i++) {
      var channelReq = this.pendingConnections[i];
      await this._openChannel(channelReq.tag, channelReq.f);
    }
    this.pendingConnections = [];
  }


  sendInChannel(tag: string, data: string) {
    if (tag in this.channels) {
      this.channels[tag].write(data);
    } else {
      console.log('channel not in map');
    }
  }
}
