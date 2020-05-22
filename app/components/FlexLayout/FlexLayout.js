import type { configType, DockerProps, getComponentType, onConfigChangeType } from '../DockerLayout/DockerProps';

import { flexLayoutSingleton } from '../../NonReduxServices/FlexLayout/FlexLayoutSingleton';

import FlexLayout from 'flexlayout-react';
import './FlexLayout.css';

function setPropetry(obj, modelName, value) {
	if (value !== undefined) {

		if (modelName === 'type') {
			switch (value) {
				case 'tab':
					value = 'tabset';
					break;
				case 'row':
					value = 'row';
					break;
				case 'col':
					value = 'row';
					break;
				case 'component':
					value = 'tab';
					break;
			}
		}
		obj[modelName] = value;
	}
}

export function adaptConfig(config: configType) {

	if (config == null)
		return null;

	var model = {};

	setPropetry(model, 'type', config.type);
	setPropetry(model, 'name', config.name);
	setPropetry(model, 'component', config.componentName);
	setPropetry(model, 'enableClose', config.canClose);
	setPropetry(model, 'weight', config.weight);


	if (config.children) {
		var children = [];
		for (let i = 0; i < config.children.length; i++) {
			children.push(adaptConfig(config.children[i]));
		}


		if (children.length > 0)
			setPropetry(model, 'children', children);
	}

	return model;
}

export function FlexLayoutAdapter(props: DockerProps) {
	const { config, getComponent, onConfigChange, shouldAdaptConfig = true } = props;

	var model = config;

	if (shouldAdaptConfig) {
		var layout = adaptConfig(config);
		model = {
			global: {
				splitterSize: 1,
				borderBarSize: 20,
				tabSetTabStripHeight: 20,
				tabSetHeaderHeight: 22,
				tabSetClassNameTabStrip: 'tabStrip',
				tabSetClassNameHeader: 'flexHeader'
			},
			borders: [],
			layout
		};
	}

	console.log('Model', FlexLayout.Model.fromJson(model));

	return {
		model: FlexLayout.Model.fromJson(model), factory: getComponent, onModelChange: onConfigChange,
		ref: (ref) => flexLayoutSingleton.setReference(ref)
	};
}
