import { Server } from './Server';

export class SSHConfig {
  host : string;
  port : number;
  username : string;
  password : string;
  privateKey : string;
  passphrase : string;

  static FromServer(server : Server) : SSHConfig{
    console.log("config server", server);
    return {
      host : server.host,
      port : server.port,
      username : server.username,
      password : server.password,
      privateKey : server.key ? server.key.privateKey : null,
      passphrase : server.key ? server.key.passphrase : null
    }
  }
}
