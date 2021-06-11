// @flow
import React, { Component } from 'react';
import FlowControl from '../components/SessionStartComponents/FlowControl/FlowControl';
import Provider from 'react-redux/lib/components/Provider';

type Props = {
    history: {}
};

export default class Root extends Component<Props> {
    render() {
        const { history, store } = this.props;
        return (
            <>
                <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"/>
                {/*<ConnectedRouter history={history}>*/}
                {/*<Routes />*/}
                {/*</ConnectedRouter>*/}
                <div style={{
                    height: '100vh',
                    width: '100vw'
                }}>
                    <FlowControl/>
                </div>
            </>
        );
    }
}
