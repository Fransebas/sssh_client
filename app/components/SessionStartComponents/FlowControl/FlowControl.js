import React, { Component, Dispatch } from 'react';
import { connect, Provider } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import ssh from '../../../Services/SSH/index';
import ValidateNewServer from '../ValidateNewServer/ValidateNewServer';
import SessionSelect from '../SessionSelect/SessionSelect';
import { SSH_STATES } from '../../../Services/SSH/ssh.reducer';
import AdminMenu from '../../AdminMenu/AdminMenu';
import MainScreen from '../../MainScreen/MainScreen';
import { Loading } from '../../BuildingBlocks/GUI/Loading';
import InvalidHostKey from '../InvalidHostKey/InvalidHostKey';
import { configureStore } from '../../../store/configureStore';
import { modulesSingleton } from '../../../NonReduxServices/Modules/Modules';

export interface ValidateNewServerProps extends DispatchableComponentInterface {
    state: string;
}

export const store = configureStore({});
modulesSingleton.setStore(store);


class FlowControl extends React.Component<ValidateNewServerProps, any> {

    constructor(props) {
        super(props);
        this.state = {
            state: SSH_STATES.LOGGED_OUT,
            waiting: false
        };
        store.subscribe(() => {
            this.onStateChange();
        });
    }

    onStateChange() {
        const { state } = this.state;
        let props = store.getState();

        const { dispatch } = store;
        if (state !== props.ssh.state && props.ssh.state === SSH_STATES.VALID_KEY) {
            this.setState({ state: props.ssh.state, waiting: props.ssh.waiting });
            dispatch(ssh.dispatchActions().startConnection());
        }

        console.log("props.ssh", props.ssh);

        this.setState({ state: props.ssh.state, waiting: props.ssh.waiting });
    }

    componentWillMount() {
        const { dispatch } = store;

        console.log('CONTEXT', this.context);
        if (this.state.state === SSH_STATES.VALID_KEY) {
            dispatch(ssh.dispatchActions().startConnection());
        }
    }

    shouldComponentUpdate(nextProps, nextState) {
        const { dispatch } = store;
        // if (this.state.state === SSH_STATES.VALID_KEY) {
        // 	dispatch(ssh.dispatchActions().startConnection());
        // 	return false;
        // }
        return true;
    }

    render() {
        var debug = true;


        // if (debug)
        // 	return (
        // 		<ValidateNewServer hashedKey={"abc"}/>
        // 	);

        console.log("state", this.state);

        const { state, waiting } = this.state;
        switch (state) {
            case SSH_STATES.LOGGED_OUT:
                return (
                    <Provider store={store}>
                        <AdminMenu/>
                    </Provider>
                );
            case SSH_STATES.CONNECTED_WITH_SESSION:
                return (
                    <Provider store={store}>
                        <MainScreen store={store}/>
                    </Provider>
                );
            case SSH_STATES.VALID_KEY:
                return (
                    <Provider store={store}>
                        <Loading/>
                    </Provider>);
            case SSH_STATES.VERIFYING:
                return (
                    <Provider store={store}>
                        <ValidateNewServer/>
                    </Provider>
                );
            case SSH_STATES.INVALID_KEY:
                return (
                    <Provider store={store}>
                        <InvalidHostKey/>
                    </Provider>
                );
            case SSH_STATES.CONNECTED_NO_SESSION:
                if (waiting)
                    return (<Loading/>);
                return (
                    <Provider store={store}>
                        <SessionSelect/>
                    </Provider>
                );
            default:
                return (<p> Loading </p>);
        }

    }
}


// function mapStateToProps(state) {
// 	return {
// 		...state.ssh
// 	};
// }

export default FlowControl;
//export default connect(mapStateToProps)(FlowControl);



