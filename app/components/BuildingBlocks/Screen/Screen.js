import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
//import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import type { ComponentInterface } from '../../../Models/model.utils';
import 'react-tabs/style/react-tabs.css';

import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';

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

	constructor(props) {
		super(props);
		this.state = {
			selectedTab: 0
		};
	}

	onTabChange(event, newValue) {
		this.setState({ selectedTab: newValue });
	}

	render() {
		const { selectedTab } = this.state;
		const { children, style } = this.props;

		var children2 = children;
		if (!Array.isArray(children2))
			children2 = [children2];

		const titles: JSX.Element[] = children2.map((e: CTab) => <Tab
			style={{ ...style }} label={e.props.name}> </Tab>);

		console.log('selectedTab', selectedTab);
		const tabsDOM: JSX.Element[] = children2.map((e: CTab, i) => {
				var style = {
					height: '90%',
				};
				if (i !== selectedTab) {
					style["position"] = "absolute";
					style["top"] = 9999;
					style["height"] = "100px";
					style["width"] = "500px";
				}
				return (
					<div style={style}>
						{e.props.children}
					</div>
				);
			}
		);

		return (
			<div style={{
				height: '100%'
			}}>
				<div style={{
					height: '10%'
				}}>
					<Tabs value={selectedTab}
					      onChange={(event, newValue) => this.onTabChange(event, newValue)}
						// aria-label="disabled tabs example"
					>
						{titles}
					</Tabs>
				</div>
				{tabsDOM}
			</div>
		);
	}
}



