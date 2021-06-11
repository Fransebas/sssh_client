import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import type { SessionModel } from '../../../Models/Session';
import ssh from '../../../Services/SSH/index';
import { Session } from '../../BuildingBlocks/Session/Session';
import { HorizontalLayout, VerticalLayout } from '../../BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../../BuildingBlocks/GUI/IconButton';
import { ClickableDiv } from '../../BuildingBlocks/GUI/ClickableDiv';
import { Subtitle } from '../../BuildingBlocks/GUI/Subtitle';
import { SSH_STATES } from '../../../Services/SSH/ssh.reducer';

export interface SessionProps extends DispatchableComponentInterface {
	sessions?: SessionModel[];
}


class SessionSelect extends React.Component<SessionProps, any> {

	props: SessionProps;

	constructor() {
        super();
        this.state = {
            connecting : false
        };
    }

	componentWillMount() {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().getSessions());
	}

	onClick(id: string) {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().selectSession(id));
	}

	onNewSessionClick() {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().createSession());
	}

	onBack() {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().disconnect());
	}

	onSessionEdited(session: SessionModel) {
		const { dispatch } = this.props;
		dispatch(ssh.dispatchActions().changeSessionName(session.ID,session.Name));
	}

	onSessionDeleted(session: SessionModel) {
		const { dispatch } = this.props;
		console.log('delete session', session);
		dispatch(ssh.dispatchActions().deleteSession(session));
	}

	render() {
		const { dispatch, sessions } = this.props;
		const { connecting } = this.state;
        //var session : SessionModel;

		if (!sessions) {
			return (
				<p>Loading...</p>
			);
		}

		if (sessions.length === 0 && !connecting) {
		    this.setState({connecting : true})
			dispatch(ssh.dispatchActions().createSession());
		}

		var sessionDOM: JSX.Element[] = [];
		sessions.forEach((session: SessionModel) => {
			sessionDOM.push(
				<Session onEdit={(s) => this.onSessionEdited(s)} onDelete={(s) => this.onSessionDeleted(s)} flex={1}
				         onClick={(id: string) => this.onClick(id)} session={session}> </Session>
			);
		});
		return (
			<VerticalLayout stretch={true}>
				<ClickableDiv flex={5} style={{ height: '100%' }} onClick={() => this.onBack()}>
					<HorizontalLayout>
						<CIconButton onClick={() => this.onBack()} type={'back'}/>
						<Subtitle> back </Subtitle>
					</HorizontalLayout>
				</ClickableDiv>
				<HorizontalLayout flex={95}>
					{sessionDOM}
				</HorizontalLayout>
				<ClickableDiv onClick={() => this.onNewSessionClick()} flex={5} style={{ height: '100%' }}>
					<HorizontalLayout>
						<Subtitle> New Session </Subtitle>
						<CIconButton onClick={() => this.onNewSessionClick()} type={'arrowright'}/>
					</HorizontalLayout>
				</ClickableDiv>
			</VerticalLayout>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state.ssh
	};
}

export default connect(mapStateToProps)(SessionSelect);



