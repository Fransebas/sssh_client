import { SSSHClient } from '../../NonReduxServices/SSH/SSSHClient';
import { sshService } from './ssh.service';
import { Key } from '../../Models/Key';
import { ssh } from './index';
import { sshClient } from '../utils';

const { exec } = require('child_process');

async function register(validResponse) {
    let state = validResponse.state;
    if (state === 'unregistered') {
        await sshService.addHost('localhost', validResponse.hashedKey);
    }
}

let options = {
    name: '',
    host: 'localhost',
    port: 22,
    username: 'sffranco',
    password: 'Riemann.17AS'
};

test('sshService createSession', async () => {
    let validResponse = await sshService.verifyConnection(options);
    await register(validResponse);
    let started = await sshService.startConnection();

    let id = await sshService.createSession();
    expect(id).toBeDefined();

    await sshService.deleteSession({
        ID: id
    });
    await sshService.disconnect();
});

test('sshService getSessions', async () => {
    let validResponse = await sshService.verifyConnection(options);
    await sshService.startConnection();

    await sshService.createSession();
    await sshService.createSession();
    await sshService.createSession();

    let sessions = await sshService.getSessions();

    expect(sessions.length).toBeGreaterThanOrEqual(3);

    sessions = await sshService.getSessions();

    expect(sessions.length).toBeGreaterThanOrEqual(3);

});

test('sshService runTerminal', async () => {
    let validResponse = await sshService.verifyConnection(options);
    await sshService.startConnection();

    let id = await sshService.createSession();

    let promise = new Promise((resolve, reject) => {
        //sshClient.runCommand(`/usr/local/bin/sssh_server -mode=proxy -command=Terminal -superbashID=${id}`, (error, conn) => {
        sshClient.runCommand(`/usr/local/bin/sssh_server -mode=proxy -command=Terminal -superbashID=${id}`, (error, conn) => {
            if (error)
                reject(error);

            conn.on('data', (data) => {
                resolve(data);
                conn.write('\n echo a');
            }).on('close', resolve);
            conn.stderr.on('data',reject);
        });
    });

    await promise;

});



test('sshService http request', async () => {
    let validResponse = await sshService.verifyConnection(options);
    await sshService.startConnection();

    let id = await sshService.createSession();

    let message = "abc";

    let echoRes = await sshClient.sendRequest(id, "/Echo/echo", message);
    expect(echoRes + "").toEqual(message);
    let stopRes = await sshClient.sendRequest(id, "/Stop/stop", null);
});

test('sshService socket', async () => {
    let validResponse = await sshService.verifyConnection(options);
    await sshService.startConnection();

    let id = await sshService.createSession();

    let message = "abc";

    let echoRes = await sshClient.openChannel(id, "Echo/wsecho");

    echoRes.on('open', async () => {
        echoRes.send(message);
    });

    echoRes.on('message', async (data) => {
        expect(data + "").toEqual(message);

        echoRes.terminate();
        let stopRes = await sshClient.sendRequest(id, "/Stop/stop", null);
    });
});


test('exec', async () => {
    let promise = new Promise((resolve, reject) => {
        exec(`/usr/local/bin/sssh_server -mode=proxy -command=Terminal -superbashID=${'63471'}`, (error, stdout, stderr) => {
            if (error) {
                console.log(`error: ${error.message}`);
                return;
            }
            if (stderr) {
                console.log(`stderr: ${stderr}`);
                return;
            }
            resolve(stdout);
        });
    });

    await promise;
});
