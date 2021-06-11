import { Client } from 'ssh2';
import { PackageAssembler } from './PackageAssembler/PackageAssembler';
import { HostKey, KnownHosts } from '../KnownHosts';

let http = require('http');
import { Callback } from '../WorkerVirtualizer/WorkerVirtualizer';
import { SSHConfig } from '../../Models/SSHConfig';
import { Server } from '../../Models/Server';

const Denque = require('denque');

var util = require('util');

export class VerifyResonse {
    state: 'valid' | 'invalid' | 'unregistered';
    hashedKey: string;
}

type onCommandRun = (conn, error) => void;

let HTTPAgent = require('ssh2').HTTPAgent;
const WebSocket = require('ws');

function isErrorStatus(code) {
    return code >= 400;
}

function isSuccessfulStatus(code) {
    return code < 400;
}

export class SSSHClient implements SSSH {
    // TODO: handle errors


    conn: Client;
    httpAgent: HTTPAgent;
    config;
    _isConnected: boolean;

    channels: {} = {};


    pendingConnections = [];

    packageAssembler: PackageAssembler = new PackageAssembler();

    shouldConect: (toConnect: boolean) => void;

    options;

    resolve;

    id: string;

    isConnected() {
        return this._isConnected;
    }

    init(server: Server) {
        this.options = SSHConfig.FromServer(server);
    }


    _setDefaults(options, resolve) {
        if (!options.port)
            options.port = 2222;
        if (!options.host)
            options.host = 'localhost';


        options['hostHash'] = 'sha256';
        options['hostVerifier'] = (hashedKey, callback) => {
            this._verifyHost(options.host, hashedKey, callback, resolve).then();
            return undefined;
        };

        return options;
    }

    static validHostKeysAlgo() {
        return [
            'RSA'
        ];
    }

    verifyHost(): Promise<'valid' | 'invalid' | 'unregistered'> {
        return new Promise((resolve, reject) => {
            this.ssh_config = this._setDefaults(this.options, resolve);
            this.conn.on('error', (e) => {
                console.log('e', e);
                reject(e);
            });
            // This kickstarts the verification process which is handled by a callback
            this.conn.connect(this.ssh_config);

            this.httpAgent = new HTTPAgent(JSON.parse(JSON.stringify(this.ssh_config)));
        });
    }

    /**
     * Tries to find the hashedKey in the saved key, if they key hasn't been validated,
     * it returns unregistered
     * */
    async _verifyHost(host: string, hashedKey, callback, resolve): void {
        // callback is for async purposes
        this.shouldConect = callback;


        var knownHost = new KnownHosts();
        var res = await knownHost.exist(host);
        if (!res) {
            resolve({ state: 'unregistered', hashedKey });
        } else {
            var fired = false;
            var hostsObj: HostKey[] = await knownHost.getHost(host);
            hostsObj.forEach(hostObj => {
                const buffer = Buffer.from(hostObj.hash, 'base64');
                const bufString = buffer.toString('hex');
                if (bufString === hashedKey) {
                    resolve({ state: 'valid', hashedKey });
                    fired = true;
                }
            });
            if (!fired) {
                resolve({ state: 'invalid', hashedKey });
            }
        }
    }

    /**
     * Add a given host to the list, but a hash of the host key should be provided to verify identity
     * It's necessary to test the hash again because someone could have faked hostKey but we already have
     * hashedKey and the user is supposed to test it's validity before this step so testing equality should help
     * prevent that attack
     * */
    async registerHost(host: string, hostKey: string, hashedKey: string): Promise<void> {
        var knownHost = new KnownHosts();
        var hostKeyObj = await knownHost.getHostKeyFromStr(hostKey);

        const buffer = Buffer.from(hostKeyObj.hash, 'base64');
        const bufString = buffer.toString('hex');

        if (bufString === hashedKey) {
            return await knownHost.addHost(host, hostKey);
        } else {
            throw 'Key Hash doesn\'t match ';
        }

    }

    constructor(options: SSHConfig) {
        this.conn = Client();

        this.options = options;
    }


    disconnect() {
        this.conn.destroy();
        this._isConnected = false;
        this.channels = {};
    }

    startSFTP(): Promise<any> {
        return new Promise((resolve, reject) => {
            this.conn.sftp((err, sftp) => {
                if (err) {
                    resolve(null);
                }
                resolve(sftp);
            });
        });
    }

    start(): Promise<boolean> {
        return new Promise((resolve, reject) => {
            this.resolve = resolve;
            this.conn.on('error', (e) => {
                console.log('e', e);
                reject(e);
            });
            this.conn.on('ready', async () => {
                this._isConnected = true;

                // TODO: there can be async problems with the function bellow
                await this._createPendingConnections();
                resolve(this.isConnected());
            });
            this.shouldConect(true);
        });

    }

    getPublicKey(): Promise<HostKey[]> {
        let knownHost = new KnownHosts();
        return knownHost.getPublicKeysFromServer(this.options.host);
    }

    // Send a request, trying to emulate http request
    sendRequest(sessionID: string, tag: string, payload: string): Promise<T> {

        if (!this.isConnected()) {
            throw 'SSH client is not connected';
        }

        let agent = new HTTPAgent(JSON.parse(JSON.stringify(this.ssh_config)));
        return new Promise((resolve, reject) => {
            let request = http.request({
                host: '127.0.0.1',
                agent,
                port: sessionID,
                path: tag,
                method: 'POST'
            }, (res) => {
                if (isErrorStatus(res.statusCode)) {
                    reject(res.statusCode);
                } else {
                    const chunks = [];
                    res.on('data', (data) => chunks.push(data));
                    res.on('end', () => resolve(Buffer.concat(chunks)));
                }
            });
            if (payload)
                request.write(payload);
            request.end();
        });
    }

    // returns the channel to make subsequent write calls and send data
    // the tag is the desired action we want to call in the server
    _openChannel(tag: string,
                 onReadyWriting: () => void = () => {
                 },
                 ef: (string) => void = () => {
                 }
    ) {
        this.conn.exec('channel&' + tag, (err, channel) => {
            if (err)
                ef(err);
            else {
                onReadyWriting && onReadyWriting(new IOChannelWrapper(channel));
            }
        });
    }

    runCommand(command: string, onCommandExec: onCommandRun) {
        this.conn.exec(command, onCommandExec);
    }


    // Opens a communication channel with the server,
    // If the connection isn't stablished it stores the information to later initialization
    // the tag is the desired action we want to call in the server
    openChannel(sessionID: string, tag: string) : WebSocket {
        if (!this.isConnected()) {
            throw 'SSH client is not connected';
        }
        return new WebSocket(`ws://127.0.0.1:${sessionID}/${tag}`, null, {
            agent: this.httpAgent
        });
    }


    // Creates all channels that were waiting
    async _createPendingConnections() {
        // we could make all this in an async manner but for simplicity
        // we will make them one after the other
        // regardless this is not a big optimization because under normal conditions
        // this should only happen onece and shouldn't take more than 2 seconds
        for (let i = 0; i < this.pendingConnections.length; i++) {
            var channelReq = this.pendingConnections[i];
            await this._openChannel(channelReq.tag, channelReq.onChannel);
        }
        this.pendingConnections = [];
    }

    close() {
        this.channels = {};
        this.conn = null;
    }
}

export class IOChannelWrapper {
    channel;
    queue = new Denque();
    inputFunction = null;

    constructor(channel) {
        channel.on('data', (data) => {
            if (this.inputFunction) {
                const encoder = new util.TextDecoder();
                data = encoder.decode(data);
                this.inputFunction(data);
            } else {
                this.queue.push(data);
            }

        });
        this.channel = channel;
    }

    write(data: string) {
        this.channel.write(data);
    }

    onInput(f: (data: string) => void) {
        // TODO: I have some multithread worries, but maybe I shouldn't worry because of V8 js
        while (!this.queue.isEmpty()) {
            var d = this.queue.pop();
            f(d);
        }
        this.inputFunction = f;
    }

    onClose(f: (data: string) => void) {
        this.channel.on('close', (code, signal) => {
            f({ code, signal });
        });
    }
}


export class PublicKeyShare {
    Key: string;
    Hash: string;
    Mnemonic: string;
}


export interface SSSH {
    // TODO: handle errors


    isConnected(): Promise<boolean>;

    _setDefaults(options, resolve): void;

    verifyHost(): Promise<'valid' | 'invalid' | 'unregistered'>;

    /**
     * Add a given host to the list, but a hash of the host key should be provided to verify identity
     * It's necessary to test the hash again because someone could have faked hostKey but we already have
     * hashedKey and the user is supposed to test it's validity before this step so testing equality should help
     * prevent that attack
     * */
    registerHost(host: string, hostKey: string, hashedKey: string): Promise<void>;

    disconnect(): Promise<any>;

    startSFTP(): Promise<any>;

    start(): Promise<boolean>;

    getPublicKey(): Promise<PublicKeyShare>;

    // Send a request, trying to emulate http request
    sendRequest(tag: string, payload: string): Promise<any>;


    // Opens a communication channel with the server,
    // If the connection isn't stablished it stores the information to later initialization
    // the tag is the desired action we want to call in the server
    openChannel(callback: Callback, tag: string): Promise<any>;


    sendInChannel(tag: string, data: string): Promise<void>;
}
