import { CModule } from '../types';
import { createStandardAction } from '../utils';
import { Constants } from '../../reducers/Utils';
import { initialState } from './ProcessStatus.reducer';
import { processStatusService } from './ProcessStatus.service';
import processStatusReducer from './ProcessStatus.reducer';
import { Element } from 'react';
import ProcessStatusC from './Components/ProcessStatus.component';
import { createStore } from '../service.store';
import {Provider} from 'react-redux';
import React from 'react';
import { ProcessStatusConstants } from './ProcessStatus.constants';
import { ProcessStatusActions } from './ProcessStatus.actions';

export class ProcessStatus extends CModule {
    name = 'processStatus';

    foreignModuleConstants = {};

    context;

    constructor(props) {
        super(props);
        this.context = React.createContext({ module: this });
    }


    getTitle() {
        return 'Process Status (ps -aux)';
    }

    getName(): string {
        return this.name;
    }

    rootComponent(): Element {

        let store = createStore(this.reduce);
        const Context = this.context;
        return () => (
            <Context.Provider module={this}>
                <Provider store={store}>
                    <ProcessStatusC/>
                </Provider>
            </Context.Provider>
        );
    }

    reduce(state: any, action: any): any {
        return processStatusReducer(state, action);
    }


    getInitialState(): any {
        return initialState;
    }

    dispatchActions() {
        return ProcessStatusActions;
    }


    messageReceived(action: string, value: any, dispatch) {
        console.log('No current action is public');
    }
}

export default new ProcessStatus();
