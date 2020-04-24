import { FilesManager } from '../DirectoriesManager/FilesManager';
import { CModule } from '../../Services/types';

var fs = require('fs');
var path = require('path');

export class Plugin {

	path: string;

	constructor(absolutepath) {
		this.path = absolutepath;
		//
		// console.log('__dirname', __dirname);
		// console.log('this.path', this.path);
	}

	load() {
		var module1 = global.require(this.path);
		return module1.default
	}

}

export class PluginLoader {

	plugins = [];
	pluginsMap = {};

	pluginReducer(state = {}, action) {
		this.plugins.forEach((plugin : CModule) => {
			var name : string = plugin.getName();
			var pluginState = state[name];
			state[name] = plugin.reduce(pluginState, action);
		});
		return state;
	}

	loadPlugins() {
		return new Promise((resolve, reject) => {
			var fm = new FilesManager();

			var dir = fm.configFolder('plugins');
			if (!fs.existsSync(dir)) {
				fs.mkdirSync(dir);
			}

			fs.readdir(dir, (err, files) => {
				let plugins = [];
				if (err) {
					reject(err);
					return;
				}
				files.forEach(file => {
					// I think I don't need to ask if its a directory, lets just import
					// var stats = fs.stat(file);
					// if (stats.isDirectory()){
					//
					// }
					var plugin = new Plugin(path.join(dir, file, 'dist'));
					plugins.push(plugin);
				});

				this.plugins = [];
				this.pluginsMap = {};
				plugins.forEach((plugin: Plugin) => {
					try {

						var module = plugin.load();
						console.log("module", module);
						this.pluginsMap[module.getName()] = module;
						this.plugins.push(module);
					} catch (e) {
						console.log("e", e);
					}
				});
				//resolve(paths.join(plugins, "index.js"));
				resolve(this.plugins);
			});

		});
	}
}


export var pluginLoaderSingleton = new PluginLoader();
