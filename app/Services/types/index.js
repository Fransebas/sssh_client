import { API } from '../../NonReduxServices/API/API';
import { Element } from 'react';

export interface Service {
	name: string;
	reducer: (state :any, action : any) => any;
	constants: any,
	actions: any,
	initialState : any,
	API : API,
}

type actions = { [name] : () => any } ;
/**
 * TODO: this is not yet in use, but is a good option
 * */
export class CModule {

	foreignModuleConstants;

	hasRootComponent = true;

	getTitle(){
		return this.getName();
	}

	constructor(API){
		this.API = API;
	}

	init(API){
		this.API = API;
	}

	/**
	 * The name in the Redux store
	 * */
	getName() : string {
		throw "Get getName is not implemented";
	}

	/**
	 * React redux reducer
	 * */
	reduce(state :any, action : any) : any {
		throw "reducer is not implemented";
	}

	constants: { [name] : string } = {};

	/** This function is called only on the initialization of the Module */
	getInitialState() : any {
		throw "Get getInitialState is not implemented";
	}

	/**
	 * Dictionary of dispatchable actions
	 * */
	//dispatchActions : { [name] : () => any };
	dispatchActions() : actions {
		throw "Get dispatchActions is not implemented";
	}

	/**
	 * If your module wants to set a value in the API state
	 * */
	apiReduce(state :any, action : any) : any {
		return state;
	}

	/**
	 * Returns the root component that the user chan choose to show
	 * */
	rootComponent() : Element {
		if (this.hasRootComponent)
			throw `${this.getName()} is component-less e.e`;
		else
			console.log(`No root component implemented in ${this.getName()}`);
	}

	/**
	 Return whatever the reducer should only receive it's data or the whole data
	 default value is false
	 */
	isGlobalReducer() : boolean {
		return false
	}

	/** This method is for communication between modules, the idea is that
	 * given the name of the action it performs a dispatch if the action exist
	 * */
	messageReceived(action : string, value : any, dispatch){
		//throw "Get messageReceived is not implemented";
	}

	mapStateToProps(state){
		return {
			...state[this.getName()]
		}
	}
}
