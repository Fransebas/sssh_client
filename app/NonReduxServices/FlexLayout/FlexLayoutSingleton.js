import { Component } from 'react';
import GoldenLayout from 'golden-layout';

import TextEditor from '../../Services/TextEditor';
import Man from '../../Services/Man';
import Files from '../../Services/SFTP';
import Terminal from '../../Services/Terminal';
import RecentCommands from '../../Services/History';
import CommandList from '../../Services/CommandList';

import React from 'react';
import type { ConfigPart } from '../../components/DockerLayout/DockerProps';
import { adaptConfig } from '../../components/FlexLayout/FlexLayout';
import { CModule } from '../../Services/types';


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
		console.log("node",node);
		console.log("node.getExtraData()",node.getExtraData());
		return this.components[componentName];
	}

	addTab(componentName : string, title : string, canClose : boolean = false){
		console.log("this.layout",this.layout);
		this.layout.addTabToActiveTabSet({
			type: 'tab',
			name: title,
			component:componentName,
			canClose,
			config : "asdaldfjaklsdf"
		});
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
