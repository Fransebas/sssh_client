import React, { Component, Dispatch } from 'react';
import type { ComponentInterface } from '../../../Models/model.utils';
import { CTab } from '../Screen/Screen';
import { HorizontalLayout } from './Layouts/Layouts';
import ReactList from 'react-list';
import { SelectableItem } from './SelectableItem';
import { ClickableDiv } from './ClickableDiv';
import { Subtitle } from './Subtitle';

import { FixedSizeList as List } from 'react-window';
import ResizeObserver from 'react-resize-observer';
import { Theme } from '../../../Themes/Themes';


export interface TabsProps extends ComponentInterface {
	tabs: string[];
	onChange: (i: number) => void;
}

export interface TabsState {
	selectedTab: number;
	width: number;
	height: number;
}

export class Tabs extends React.Component<TabsProps, TabsState> {

	listRef = React.createRef();

	constructor(props) {
		super(props);
		this.state = {
			selectedTab: 0,
			width: 100,
			height: 100
		};
	}

	onTabSelected(i) {
		const { onChange } = this.props;
		this.setState({ selectedTab: i });
		onChange && onChange(i);
	}

	render() {
		const { tabs } = this.props;
		const { selectedTab } = this.state;

		var width = '100px';
		var height = '19px';

		var tabsObj = tabs.map((t, i) => {
			return { t, i };
		});


		return (
			<>
				<ResizeObserver onResize={(rect) => {
					this.setState({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>
				<div style={{
					borderBottom: '1px solid ' + Theme.detailsColor
				}}>
					<List

						height={19}
						width={this.state.width}
						itemSize={100}
						layout="horizontal"
						itemCount={tabs.length}
						//ref={this.listRef}
					>
						{({ index, style }) => {
							return (
								<ClickableDiv
									selected={index === selectedTab}
									style={{
										alignItems: 'center',
										display: 'flex',
										width: width,
										height: height,
										justifyContent: 'center',
										...style
									}}
									onClick={() => this.onTabSelected(tabsObj[index].i)}>
									<Subtitle> {tabsObj[index].t} </Subtitle>
								</ClickableDiv>
							);
						}}
					</List>
				</div>
			</>
		);
	}
}
