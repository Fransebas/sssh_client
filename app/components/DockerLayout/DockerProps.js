import type { DispatchableComponentInterface } from '../../Models/model.utils';
import { InputManager } from '../BuildingBlocks/CommandLine/CommandLine';


interface ConfigPart {

	/** Title in the tab
	 * */
	name : string;

	/** String to reference the component, you have to provide the function to transform string to function
	 * */
	componentName : string;

	/** Type: tab | row | col | component
	 * */
	type : string;

	/** Can the tab be closed?
	 * */
	canClose?:boolean;

	/** if type not component => children is the content
	 * */
	children : configType;

	/** Relative size
	 * */
	weight : number;
}

type getComponentType = (name : string) => React.Component;
type configType = {[name] : ConfigPart};
type onConfigChangeType = ( config :  {[name] : ConfigPart} ) => void;

export interface DockerProps extends DispatchableComponentInterface {
	config : configType;
	getComponent : getComponentType;
	onConfigChange : onConfigChangeType;
	adapter : (config : configType, getComponent : getComponentType, onConfigChange : onConfigChangeType) => any;
	DockerComponent : React.Component;
}


