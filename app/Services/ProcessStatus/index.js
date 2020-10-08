
import { CModule } from '../types';
import { createStandardAction } from '../utils';
import { Constants } from '../../reducers/Utils';
import { initialState } from './ProcessStatus.reducer';
import { processStatusService } from './ProcessStatus.service';
import processStatusReducer from './ProcessStatus.reducer';
import { Element } from 'react';
import ProcessStatusC from './Components/ProcessStatus.component';
import { createStore } from "redux";
import Provider from 'react-redux/es/components/Provider';
import ManComponent from '../Man/Components/Man';
import React from 'react';

export class ProcessStatus extends CModule {
	name = 'processStatus';

	foreignModuleConstants = {
	};

	getTitle() {
		return "Process Status (ps -aux)"
	}

	getName() : string {
		return this.name;
	}

	rootComponent() : Element {
		let store = createStore(this.reduce);
		return () => (
			<Provider store={store}>
				<ProcessStatusC />
			</Provider>
		);
	}

	reduce(state :any, action : any) : any {
		return processStatusReducer(state, action);
	}

	static constants = Constants('PS', [
		'GET'
	]);

	getInitialState() : any {
		return initialState;
	}

	dispatchActions() {
		return {
			getProcess: () => createStandardAction(processStatusService.getProcess, ProcessStatus.constants, 'PS_GET', 'processList')
		};
	}


	messageReceived(action : string, value : any, dispatch){
		console.log("No current action is public");
	}
}

export default new ProcessStatus();
