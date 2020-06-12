import { FilesManager } from '../DirectoriesManager/FilesManager';
import { CModule } from '../../Services/types';
import { API } from '../API/API';
import ReactRedux, { connect } from 'react-redux';
import React, { Component } from 'react';

import reactDOM from "react-dom";
import { flexLayoutSingleton } from '../FlexLayout/FlexLayoutSingleton';
import { randomString } from '../../Services/utils';

var fs = require('fs');
var path = require('path');

window.reactDOM = reactDOM;
global.React = React;
window.react = React;

export class Plugin {

	path: string;

	constructor(absolutepath) {
		this.path = absolutepath;
		//
		// console.log('__dirname', __dirname);
		// console.log('this.path', this.path);
	}

	load() {


		// console.log("HHHEHEHEHEHEHEHEHEHEHE", require.cache);
		//
		// try{
		//
		// 	require = (name) => {
		// 		return require.cache[name];
		// 	};
		// 	var r = require("react" + plugin.path.substr(0,0));
		// 	console.log("I guess it works");
		// 	require = require2;
		// } catch (e) {
		// 	console.log("testing", e);
		// 	require = require2;
		// }
		//
		// console.log("12341234123412341243");

		let require2 = global.require;
		try {
			var myRequire = (name) => {
				console.log("Do you call me ", name);
				return require.cache[name];
			};
			global.a = "hello";
			global.require = myRequire;
			window.require = myRequire;
			var module1 = require2(this.path);
			global.require = require2;
		} catch (e) {
			global.require = require2;
			throw e;
		}

		return module1.default
	}

}

/**
 * This reducer makes the state returns to the default values
 * */
function generalReducer(state, action, initialState) {
	switch (action.type) {
		case '@@INIT':
			return {
				...initialState, disconnect: {
					disconnect: true
				}
			};
		case 'DISCONNECT':
			return {
				...initialState, disconnect: {
					disconnect: true
				}
			};
		case 'SSH_CONNECT_SUCCESS':
			return {
				...state, disconnect: {
					disconnect: false
				}
			};
		default:
			return state;
	}

}


function initModule(module: CModule, initialState : any, api : API) {

}

function test1(s) {
	console.log("HHHEHEHEHEHEHEHEHEHEHE", require.cache);
	var require2 = require;
	try{

		require = (name) => {
			return require.cache[name];
		};
		var r = require("react" + s.substr(0,0));
		console.log("I guess it works");
		require = require2;
	} catch (e) {
		console.log("testing", e);
		require = require2;
	}

	console.log("12341234123412341243");
}

function test2(s) {
	try{
		var r = global.require("react" + s.substr(0,0));
		console.log("22222I guess it works");
	} catch (e) {
		console.log("testing", e);
	}

}

export class Modules {

	/** plugins is the list of loaded plugins
	 * */
	plugins = [];


	pluginsMap = {};
	api;
	initialState = {};

	/** modules is the list of loaded modules
	 * */
	modules = {};
	store;

	moduleClases : { [name : string] : CModule} = {};

	init(api : API){
		this.api = api;
	}

	setStore(store){
		this.store = store;
	}

	modulesReducer(sstate, action) {
		var state = sstate;
		state = generalReducer(state, action, {
			...this.initialState
		});
		if (state.modules) {
			for (var name in this.modules) {
				var pluginState = state.modules[name];

				if (pluginState === null || pluginState === undefined)
					pluginState = this.initialState[name];
				state.modules[name] = this.modules[name].reduce(pluginState, action);
			}
		}

		return state;
	}

	/** This new method to initialize modules doesn't take into account a global store
	 * every module takes care of their own store of whatever they use
	 * */
	newInitModule(moduleName : string, args, position ?: number[]) : JSX.Element {
		let module : CModule = this.moduleClases[moduleName](args);
		module.init(this.api);
		return module.rootComponent();
	}

	initModule(module: CModule, store) {
		this.modules[module.getName()] = module;
		this.initialState[module.getName()] = { ...module.getInitialState() };
		module.init(this.api);
		//reducers[moduleInstance.getName()] = (state = moduleInstance.getInitialState(), action) => moduleInstance.reduce(state, action);
		let mapStateToProps = (state) => {
			return {
				...state.modules[module.getName()]
			};
		};
		try {

			let component = connect(mapStateToProps)(module.rootComponent(store));
			flexLayoutSingleton.registerComponent(module.getName(), component);
			//goldenLayoutSingleton.registerComponent(module.getName(), component);
		} catch (e) {
			// The try and catch is needed if someone makes a bad plugin it will not crash everything
			console.log("e", e);
		}
	}

	/** TODO: Improve this, This method is for the modules that do not follow the rules from
	 * the rest, like ssh module that needs to be separated
	* */
	initModule2(module: CModule, reducers : any) {
		this.initialState[module.getName()] = { ...module.getInitialState() };
		module.init(this.api);
		//reducers[moduleInstance.getName()] = (state = moduleInstance.getInitialState(), action) => moduleInstance.reduce(state, action);
		reducers[module.getName()] = (state = module.getInitialState(), action) => module.reduce(state, action);
		try {
			let component = module.rootComponent();
			flexLayoutSingleton.registerComponent(module.getName(), component);

			//goldenLayoutSingleton.registerComponent(module.getName(), component);
		} catch (e) {
			// The try and catch is needed if someone makes a bad plugin it will not crash everything
			console.log("e", e);
		}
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
					console.log("DIR", path.join(dir, file, 'dist'));
					var plugin = new Plugin(path.join(dir, file, 'dist'));
					plugins.push(plugin);
				});

				this.plugins = [];
				this.pluginsMap = {};

				plugins.forEach((plugin: Plugin) => {
					test1(plugin.path);
					test2(plugin.path);
					try {
						var module = plugin.load();
						this.pluginsMap[module.getName()] = module;
						this.plugins.push(module);
						this.initModule(module, this.store);
					} catch (e) {
						console.log("e2", e);
					}
				});
				//resolve(paths.join(plugins, "index.js"));
				resolve(this.plugins);
			});

		});
	}
}


export var modulesSingleton = new Modules();
