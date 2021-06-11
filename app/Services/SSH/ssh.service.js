import { sftpClient } from './../utils';
import { sshClient } from './../utils';
import { randomString } from '../utils';
import type { SessionModel } from '../../Models/Session';
import { SSSHClient } from '../../NonReduxServices/SSH/SSSHClient';
import { SFTPClient } from '../../NonReduxServices/SSH/SFTP/SFTPClient';
import { Server } from '../../Models/Server';

export const sshService = {
    verifyConnection: async (options: Server): Promise<string> => {
        await sshClient.init(options);
        return await sshClient.verifyHost();
    },
    addHost: async (host: string, hashedKey: string): Promise<true> => {
        let pubKeys: string[] = await sshClient.getPublicKey();
        let isValid = false;
        for (let i = 0; i < pubKeys.length; i++) {
            let pubKey = pubKeys[i];
            try {
                await sshClient.registerHost(host, pubKey, hashedKey);
                isValid = true;
                break;
            } catch (e) {
                isValid = false;
            }
        }
        return isValid;
    },
    startConnection: async (): Promise<boolean> => {
        await sshClient.start();

        // TODO restart sftp client
        //await sftpClient.start();
        return true;
    },
    createSession: async (): Promise<string> => {
        return new Promise((resolve, reject) => {
            sshClient.runCommand(`/usr/local/bin/sssh_server -mode=proxy -command=Create`, (error, conn) => {
                if (error)
                    reject(error);
                conn.on('data', (data) => {
                    // TODO: remove this and see how to distribute the id to all the components
                    sshClient.id = JSON.parse(data).ID;
                    resolve(JSON.parse(data).ID);
                });
                conn.on('error', reject)
                conn.stderr.on('data', reject);
            });
        });
    },
    getSessions: async (): Promise<SessionModel[]> => {
        return new Promise((resolve, reject) => {
            sshClient.runCommand(`/usr/local/bin/sssh_server -mode=proxy -command=List`, (error, conn) => {
                if (error)
                    reject(error);
                conn.on('data', (data) => {
                    resolve(JSON.parse(data));
                });
                conn.on('error', reject)
                conn.stderr.on('data', reject);
            });
        });
    },
    changeSessionName: async (id : string, name : string) => {
        return new Promise((resolve, reject) => {
            sshClient.runCommand(`/usr/local/bin/sssh_server -mode=proxy -superbashID=${id} -command=Update -name="${name}"`, (error, conn) => {
                if (error)
                    reject(error);
                conn.on('data', (data) => {
                    let res = JSON.parse(data);
                    if (res.Error !== "")
                        reject(res.Error);
                    resolve(res.Session);
                });
                conn.on('error', (e) => {
                    console.log("e", e+"");
                    reject(e)
                })
                conn.stderr.on('data', (e) => {
                    console.log("e",e+"");
                    reject(e)
                });
            });
        });
    },
    deleteSession: async (session: SessionModel) => {
        try {
            await sshClient.sendRequest(session.ID, '/Stop/stop', null);
        } catch (e){}
        return await sshService.getSessions();
    },
    disconnect: async () => {
        sshClient.disconnect();
    }
};


export class User {
    ID; //string
    constructor(obj) {
        obj && Object.assign(this, obj);
    }
}
