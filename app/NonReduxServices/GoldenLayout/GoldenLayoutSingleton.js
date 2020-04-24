import GoldenLayout from 'golden-layout';
import { Component } from 'react';

import TextEditor from '../../Services/TextEditor';
import Man from '../../Services/Man';

import Files from '../../Services/SFTP';
import Terminal  from '../../Services/Terminal';
import RecentCommands from '../../Services/History';
import CommandList from '../../Services/CommandList';


var config = {
	content: [{
		type: 'row',
		content: [
			{
				type: 'react-component',
				title: Files.getName(),
				props: {},
				component: Files.getName(),
				width : 20,
			},
			{
				type: 'column',
				content: [
					{
						type: 'react-component',
						title: Terminal.getName(),
						props: {},
						component: Terminal.getName(),
						isClosable: false,
					},
					{
						type: 'stack',
						content : [
							{
								type: 'react-component',
								title: TextEditor.getName(),
								props: {},
								component: TextEditor.getName()
							},
							{
								type: 'react-component',
								title: Man.getName(),
								props: {},
								component: Man.getName()
							}
						]
					}]
			},
			{
				type: 'column',
				width : 20,
				content: [
					{
						type: 'react-component',
						title: RecentCommands.getName(),
						props: {},
						component: RecentCommands.getName()
					},
					{
						type: 'react-component',
						title: CommandList.getName(),
						props: {},
						component: CommandList.getName()
					}
				]
			},
		]
	}]
};

class GoldenLayoutSingleton {

	components = {};

	registerComponent(name : string, element: Component) {
		if (element)
			this.components[name] = element;
	}

	getComponents(){
		return this.components;
	}

	getConfig(){
		return config;
	}


	create(ref){
		var layout = new GoldenLayout(config, ref);
		console.log("this.components",this.components);
		for (var name in this.components){
			console.log("abc", {name, c :this.components});
			layout.registerComponent(name, this.components[name]);
		}
		return layout;
	}
}

export var goldenLayoutSingleton = new GoldenLayoutSingleton();
