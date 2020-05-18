import { Component } from 'react';
import GoldenLayout from 'golden-layout';

import TextEditor from '../../Services/TextEditor';
import Man from '../../Services/Man';
import Files from '../../Services/SFTP';
import Terminal from '../../Services/Terminal';
import RecentCommands from '../../Services/History';
import CommandList from '../../Services/CommandList';

import FlexLayout from 'flexlayout-react';
import React from 'react';
import { goldenLayoutSingleton } from '../GoldenLayout/GoldenLayoutSingleton';
import type { ConfigPart } from '../../components/DockerLayout/DockerProps';
import { adaptConfig } from '../../components/FlexLayout/FlexLayout';

var initConfig = {
	type: 'row',
	height : "600",
	children: [
		{
			type: 'tab',
			weight: 20,
			children: [{
				type: 'component',
				name: Files.getTitle(),
				componentName: Files.getName()
			}]
		},
		{
			type: 'col',
			weight: 60,
			children: [
				{
					type: 'tab',
					weight: 50,
					children : [
						{
							type: 'component',
							name: Terminal.getTitle(),
							componentName: Terminal.getName(),
							canClose : false
						},
					]
				},
				{
					type: 'tab',
					weight: 50,
					children : [
						{
							type: 'component',
							name: TextEditor.getTitle(),
							componentName: TextEditor.getName()
						},
						{
							type: 'component',
							name: Man.getTitle(),
							componentName: Man.getName()
						},
					]
				},
			]
		},
		{
			type: 'col',
			weight: 20,
			children: [
				{
					type: 'tab',
					weight: 50,
					children : [
						{
							type: 'component',
							name: RecentCommands.getTitle(),
							componentName: RecentCommands.getName()
						},
					]
				},
				{
					type: 'tab',
					weight: 50,
					children : [
						{
							type: 'component',
							name: CommandList.getTitle(),
							componentName: CommandList.getName()
						},
					]
				},
			]
		}
	]
};


class FlexLayoutSingleton {

	components = {};
	layout;
	model;

	registerComponent(name: string, element: Component) {
		if (element) {
			var Element = element;
			this.components[name] = (<Element></Element>);
			//this.components[name] = (<div> WHat us </div>);
		}
	}

	getComponents() {
		return this.components;
	}

	getConfig() {
		if (this.shouldAdapt())
			return initConfig;
		return this.model;
	}

	getComponent(node){

		var componentName = node.getComponent();
		return this.components[componentName];
	}

	shouldAdapt(){
		return !this.model;
	}

	setReference(ref){
		this.layout = ref;
	}

	createDragSource(newItemConfig : ConfigPart){
		this.layout.addTabWithDragAndDropIndirect(newItemConfig.name, adaptConfig(newItemConfig), () => {
		})
	}

	storeConfig(config){
		this.model = config.toJson();
	}
}

export var flexLayoutSingleton = new FlexLayoutSingleton();
