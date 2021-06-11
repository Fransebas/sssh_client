import type { DockerProps } from '../DockerLayout/DockerProps';
import { flexLayoutSingleton } from '../../NonReduxServices/FlexLayout/FlexLayoutSingleton';
import FlexLayout from 'flexlayout-react';
import './FlexLayout.css';
import { adaptConfig } from './FlexLayout.utils';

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

	return {
		model: FlexLayout.Model.fromJson(model), factory: getComponent, onModelChange: onConfigChange,
		ref: (ref) => flexLayoutSingleton.setReference(ref)
	};
}
