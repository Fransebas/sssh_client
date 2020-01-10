import React, { Component, Dispatch } from 'react';
import type { ComponentInterface, DispatchableComponentInterface } from '../../../Models/model.utils';
import type { SessionModel } from '../../../Models/Session';
import { Title } from '../GUI/Title';
import { Subtitle } from '../GUI/Subtitle';
import { SelectableItem } from '../GUI/SelectableItem';
import { ClickableDiv } from '../GUI/ClickableDiv';
import { HorizontalLayout, VerticalLayout } from '../GUI/Layouts/Layouts';

import date from '../../../datePrototype'

interface SessionProps extends ComponentInterface {
	session: SessionModel;
	onClick?: (id: string) => void;
}

function toDateString(time : number) : string {
	return new Date(parseInt(time)).format("D MMMM YYYY HH:mm:s")
}

export class Session extends React.Component<SessionProps, any> {

	props: SessionProps;

	render() {
		const { session, onClick } = this.props;
		//var session : SessionModel;
		var name: string = session.Name ? session.Name : session.ID;
		return (
			<ClickableDiv style={{
				height: '100%',
				borderStyle: "solid",
				borderWidth: "1px 1px 1px 0",
				barderColor: '#d0d0d0'
			}} onClick={() => onClick(session.ID)}>
				<VerticalLayout>

					<div flex={30}>

					</div>

					<div flex={30}>
						<HorizontalLayout center>
							<Subtitle>  Name: </Subtitle>
							<Title> {name} </Title>
						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> ID: </Subtitle>
							<Subtitle> {session.ID} </Subtitle>
						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> Created at: </Subtitle>
							<Subtitle> {toDateString(session.TimeCreated*1000)} </Subtitle>
						</HorizontalLayout>
						<HorizontalLayout center>
							<Subtitle> Last connection at: </Subtitle>
							<Subtitle> {toDateString(session.LastConnected*1000)} </Subtitle>
						</HorizontalLayout>
					</div>

					<div flex={30}>

					</div>

				</VerticalLayout>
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


