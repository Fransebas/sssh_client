import { Component } from 'react';
import React from 'react';
import type { ConfigPart } from '../../components/DockerLayout/DockerProps';
import { adaptConfig } from '../../components/FlexLayout/FlexLayout.utils';

class FlexLayoutSingleton {

	components = {};
	layout;
	model;
    initConfig;

	registerComponent(name: string, element: Component) {
		if (element) {
			var Element = element;
			this.components[name] = (<Element></Element>);
			//this.components[name] = (<div> WHat us </div>);
		}
	}

	init(components){
	    console.log("components", components);
        this.initConfig = {
            type: 'row',
            height : "600",
            children: [
                {
                    type: 'tab',
                    weight: 20,
                    children: [{
                        type: 'component',
                        name: components.files.getTitle(),
                        componentName: components.files.getName()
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
                                    name: components.terminal.getTitle(),
                                    componentName: components.terminal.getName(),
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
                                    name: components.textEditor.getTitle(),
                                    componentName: components.textEditor.getName()
                                },
                                {
                                    type: 'component',
                                    name: components.man.getTitle(),
                                    componentName: components.man.getName()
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
                                    name: components.recentCommands.getTitle(),
                                    componentName: components.recentCommands.getName()
                                },
                            ]
                        },
                        {
                            type: 'tab',
                            weight: 50,
                            children : [
                                {
                                    type: 'component',
                                    name: components.commandsList.getTitle(),
                                    componentName: components.commandsList.getName()
                                },
                            ]
                        },
                    ]
                }
            ]
        };
    }

	getComponents() {
		return this.components;
	}

	getConfig() {
		if (this.shouldAdapt())
			return this.initConfig;
		return this.model;
	}

	getComponent(node){
		var componentName = node.getComponent();
		return this.components[componentName];
	}

	addTab(componentName : string, title : string, canClose : boolean = false){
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
