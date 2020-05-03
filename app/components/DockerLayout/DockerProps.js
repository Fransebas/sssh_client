import type { DispatchableComponentInterface } from '../../Models/model.utils';
import { InputManager } from '../BuildingBlocks/CommandLine/CommandLine';


export interface ConfigPart {

	/** Title in the tab
	 * */
	name?: string;

	/** String to reference the component, you have to provide the function to transform string to function
	 * */
	componentName?: string;

	/** Type: tab | row | col | component
	 * */
	type : string;

	/** Can the tab be closed?
	 * */
	canClose?:boolean;

	/** if type not "component" => children is the content
	 * */
	children?: configType[];

	/** Relative size
	 * */
	weight?: number;
}

export type getComponentType = (name : string) => React.Component;
export type configType = ConfigPart;
export type onConfigChangeType = ( config : ConfigPart ) => void;

export interface DockerProps extends DispatchableComponentInterface {
	adapter : (props : DockerProps) => any;
	DockerComponent : React.Component;
	config : configType;
	getComponent : getComponentType;

	/** Should the config be adapted?
	 * */
	shouldAdaptConfig : boolean;
	onConfigChange : onConfigChangeType;
}


