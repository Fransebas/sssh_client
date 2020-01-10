import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import type { ComponentInterface } from '../../../Models/model.utils';
import 'react-tabs/style/react-tabs.css';

export interface TabProps extends ComponentInterface {
	name: string;
}

export class CTab extends React.Component<TabProps, any> {

	render() {
		const { children } = this.props;
		return (
			<>
				{children}
			</>
		);
	}
}

export interface ScreenProps extends ComponentInterface {
	children: CTab[] | CTab;
}


export class Screen extends React.Component<ScreenProps, any> {

	constructor(props){
		super(props);
		this.state = {
			remainHeight : 0
		}
	}

	render() {
		const { children, style } = this.props;

		var children2 = children;
		if (!Array.isArray(children2))
			children2 = [children2];

		const titles: JSX.Element[] = children2.map((e: CTab) => <Tab
			style={{ ...style, height: '10%' }}> {e.props.name} </Tab>);

		const tabs: JSX.Element[] = children2.map((e: CTab) => <TabPanel
			style={{
				...style,
				height: '90%',
			}}> {e} </TabPanel>);

		return (
			<Tabs style={{
				height: '100%'
			}}>
				<TabList>
					{titles}
				</TabList>
				{tabs}
			</Tabs>
		);
	}
}



