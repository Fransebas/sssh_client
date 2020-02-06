import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { ComponentInterface } from '../../../Models/model.utils';
import 'react-tabs/style/react-tabs.css';
import { Tabs } from '../GUI/Tabs';
import ResizeObserver from 'react-resize-observer';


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
			selectedTab: 0,
			mainHeight: 300
		};
	}

	onTabChange(newValue) {
		this.setState({ selectedTab: newValue });
	}


	sizeChange({ width, height }) {
		const { mainHeight } = this.state;
		this.setState({ mainHeight: height });
	}

	render() {
		const { selectedTab, mainHeight } = this.state;
		const { children, style } = this.props;

		var children2 = children;
		if (!Array.isArray(children2))
			children2 = [children2];

		// const titles: JSX.Element[] = children2.map((e: CTab) => <Tab
		// 	style={{ ...style }} label={e.props.name}> </Tab>);
		const titles: string[] = children2.map((e: CTab) => e.props.name);
		const tabsDOM: JSX.Element[] = children2.map((e: CTab, i) => {
				var style = {
					height: (mainHeight - 20  + 2 ),
					width: '100%'
				};
				if (i !== selectedTab) {
					style['position'] = 'absolute';
					style['top'] = 9999;
					style['height'] = '100px';
					style['width'] = '500px';
				}
				return (
					<div style={style}>
						{e.props.children}
					</div>
				);
			}
		);
		return (
			<div
			     style={{
				     height: '100%',
				     position: 'relative'
			     }}>
				<ResizeObserver onResize={(rect) => {
					this.sizeChange({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>
				<div style={{
					height: 20
				}}>
					<Tabs value={selectedTab}
					      tabs={titles}
					      onChange={(newValue) => this.onTabChange(newValue)}
						// aria-label="disabled tabs example"
					>
						{/*{titles}*/}
					</Tabs>
				</div>
				{tabsDOM}
			</div>
		);
	}
}



