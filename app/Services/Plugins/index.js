import { CModule } from '../types';
import { Components } from '../Tail';
import { Constants } from '../../reducers/Utils';
import { modulesSingleton } from '../../NonReduxServices/Modules/Modules';
import { createStandardAction } from '../utils';

export class Plugins extends CModule {
	name = 'plugins';

	createSSSHAction: () => void;

	sshClient;

	foreignModuleConstants = {};

	init(API) {
		this.hasRootComponent = false;
	}

	getName(): string {
		return this.name;
	}

	reduce(state: any, action: any): any {
	    if (state === undefined)
	        return {
                loading: false,
                plugins : []
            };
		switch (action.type) {
			case Plugins.constants.PLUGINS_LOAD_PENDING:
				return {
					...state,
					loading: true,
					error: null
				};
			case Plugins.constants.PLUGINS_LOAD_FULFILLED:
				return {
					...state,
					plugins : action.plugins,
					loading: false,
					error: null
				};
			case Plugins.constants.PLUGINS_LOAD_REJECTED:
				return {
					...state,
					loading: false,
					error: "Error loading the plugins"
				};
			default:
				return state;
		}
	}

	static constants = {
		...Constants('PLUGINS', [
			'LOAD'
		])
	};

	getInitialState(): any {
		return {
			loading: false,
			plugins : []
		};
	}

	async load() {
		var plugins : CModule[] = await modulesSingleton.loadPlugins();
		console.log("plugins",plugins);
		return plugins.map(p => p.getName());
	}

	dispatchActions() {
		return {
			load: createStandardAction(this.load, Plugins.constants, 'PLUGINS_LOAD', 'plugins'),
		};
	}

}

export default new Plugins();
