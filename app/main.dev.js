/* eslint global-require: off */
/**
 * This module executes inside of electron's main process. You can start
 * electron renderer process from here and communicate with the other processes
 * through IPC.
 *
 * When running `yarn build` or `yarn build-main`, this file is compiled to
 * `./app/main.prod.js` using webpack. This gives us some performance wins.
 *
 * @flow
 */
import { app, BrowserWindow, globalShortcut } from 'electron';
import { autoUpdater } from 'electron-updater';
import log from 'electron-log';
import MenuBuilder from './menu';

// File selector, it has to be done in node because
// of stupid restrictions on the web
const ipc = require('electron').ipcMain;
const dialog = require('electron').dialog;
ipc.on('open-file-dialog', async function(event, args) {
	var files = await dialog.showOpenDialog({
		properties: ['openFile', "openDirectory"]
	});
	if (files) await event.sender.send('selected-file' + args, files)
});
// end


export default class AppUpdater {
	constructor() {
		log.transports.file.level = 'info';
		autoUpdater.logger = log;
		autoUpdater.checkForUpdatesAndNotify().then();
	}
}

let mainWindow = null;

if (process.env.NODE_ENV === 'production') {
	const sourceMapSupport = require('source-map-support');
	sourceMapSupport.install();
}

if (
	process.env.NODE_ENV === 'development' ||
	process.env.DEBUG_PROD === 'true'
) {
	require('electron-debug')();
}

const installExtensions = async () => {
	const installer = require('electron-devtools-installer');
	const forceDownload = !!process.env.UPGRADE_EXTENSIONS;
	const extensions = ['REACT_DEVELOPER_TOOLS', 'REDUX_DEVTOOLS'];

	return Promise.all(
		extensions.map(name => installer.default(installer[name], forceDownload))
	).catch(console.log);
};

/**
 * Add event listeners...
 */

app.on('window-all-closed', () => {
	// Respect the OSX convention of having the application in memory even
	// after all windows have been closed
	// Really ?

	//if (process.platform !== 'darwin') {
		app.quit();
	//}
});


app.whenReady().then(async () => {

    console.log("1");

    if (
        process.env.NODE_ENV === 'development' ||
        process.env.DEBUG_PROD === 'true'
    ) {
        console.log("Mode delevopment");
        await installExtensions();
    }

    console.log("2");


    //globalShortcut.register('CmdOrCtrl+R', () => {});


    mainWindow = new BrowserWindow({
        showServerCreation: false,
        width: 1024,
        height: 728,
        webPreferences: {
            nodeIntegrationInWorker: true,
            nodeIntegration: true,
            enableRemoteModule: true,
            allowRunningInsecureContent : true,
            sandbox : false
        }
    });
    //mainWindow.loadURL(`file://${__dirname}/app.html`);
    console.log(`${__dirname}/app.html`);
    mainWindow.loadFile(`${__dirname}/app.html`).then(() => {
        console.log("5");
    }).catch(e => console.log("55"));
    console.log("3");

    // @TODO: Use 'ready-to-showServerCreation' event
    //        https://github.com/electron/electron/blob/master/docs/api/browser-window.md#using-ready-to-show-event
    mainWindow.webContents.on('did-finish-load', () => {
        if (!mainWindow) {
            throw new Error('"mainWindow" is not defined');
        }
        if (process.env.START_MINIMIZED) {
            mainWindow.minimize();
        } else {
            mainWindow.show();
            mainWindow.focus();
        }
        console.log("6");
    });

    mainWindow.on('closed', () => {
        mainWindow = null;
    });

    mainWindow.openDevTools();
    const menuBuilder = new MenuBuilder(mainWindow);
    menuBuilder.buildMenu();

    // Remove this if your app does not use auto updates
    // eslint-disable-next-line
    new AppUpdater();
    console.log("4");
});
