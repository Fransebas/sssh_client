import React, { Component, Dispatch } from 'react';
import type { ComponentInterface, DispatchableComponentInterface } from '../../../Models/model.utils';
import type { SessionModel } from '../../../Models/Session';
import { Title } from '../GUI/Title';
import { Subtitle } from '../GUI/Subtitle';
import { SelectableItem } from '../GUI/SelectableItem';
import { ClickableDiv } from '../GUI/ClickableDiv';
import { HorizontalLayout, VerticalLayout } from '../GUI/Layouts/Layouts';

import date from '../../../datePrototype';
import { Input } from '../GUI/Input';
import { CIconButton } from '../GUI/IconButton';
import { Layout2 } from '../GUI/Layouts/Layout2';

interface SessionProps extends ComponentInterface {
	session: SessionModel;
	onClick?: (id: string) => void;
	onDelete?: (id: string) => void;
	onEdit?: (id: string) => void;
}

function toDateString(time: number): string {
	return new Date(parseInt(time)).format('D MMMM YYYY HH:mm:s');
}

export class Session extends React.Component<SessionProps, any> {

	props: SessionProps;

	constructor(props) {
		super(props);
		this.state = {
			editing: false,
			Name: ''
		};
	}

	componentDidMount() {
		const { session } = this.props;
		var Name: string = session.Name ? session.Name : session.ID;
		this.setState({ Name });
	}


	render() {
		const { session, onClick, onDelete, onEdit } = this.props;
		const { editing, Name } = this.state;
		//var session : SessionModel;
		var s_name: string = session.Name ? session.Name : session.ID;
		return (
			<ClickableDiv style={{
				height: '100%',
				borderStyle: 'solid',
				borderWidth: '1px 1px 1px 0',
				barderColor: '#d0d0d0'
			}} onClick={() => onClick(session.ID)}>
				<Layout2>

					<div >

					</div>

					<div >
						<HorizontalLayout center>
							<Subtitle> Name: </Subtitle>
							{
								!editing ?
									<Title onDoubleClick={() => this.setState({ editing: true })}> {s_name} </Title> :
									<Input value={Name} name={'Name'} onChange={(obj) => this.setState(obj)}
									       type={'text'}/>
							}

						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> ID: </Subtitle>
							<Subtitle> {session.ID} </Subtitle>
						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> Created at: </Subtitle>
							<Subtitle> {toDateString(session.TimeCreated * 1000)} </Subtitle>
						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> Last connection at: </Subtitle>
							<Subtitle> {toDateString(session.LastConnected * 1000)} </Subtitle>
						</HorizontalLayout>

						<HorizontalLayout center>
							<Subtitle> Actions: </Subtitle>
							{
								editing ?
									<CIconButton type={'check'} onClick={() => {
										this.setState({ editing: false });
										var nSession = {
											...session,
											Name
										};
										onEdit && onEdit(nSession);
									}}/> :
									<CIconButton type={'edit'} onClick={() => this.setState({ editing: true })}/>
							}
							<CIconButton type={'delete'} onClick={() => onDelete && onDelete(session)}/>
						</HorizontalLayout>
					</div>

					<div >

					</div>

				</Layout2>
			</ClickableDiv>
		);
	}
}


/*<ClickableDiv style={{
	height: '100%'
}} onClick={() => onClick(session.ID)}>
	<VerticalLayout>
		<VerticalLayout>
			<Title> Name: {name} </Title>
			<Subtitle> ID: {session.ID} </Subtitle>
			<Subtitle> Created at: {session.TimeCreated} </Subtitle>
			<Subtitle> Last connection at: {session.LastConnected}</Subtitle>
		</VerticalLayout>
	</VerticalLayout>
</ClickableDiv>*/


