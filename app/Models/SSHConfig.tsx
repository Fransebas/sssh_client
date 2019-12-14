import { Server } from './Server';

export class SSHConfig {
  host?: string;
  port?: number;
  username?: string;
  password?: string;
  privateKey?: string;
  passphrase?: string;

  static FromServer(server: Server): SSHConfig {
    console.log('config server', server);
    if (server.key)
      return {
        host: server.host,
        port: server.port,
        username: server.username,
        privateKey: server.key.privateKey,
        passphrase: server.key.passphrase
      };
    else
      return {
        host: server.host,
        port: server.port,
        username: server.username,
        password: server.password
      }
  }
}
