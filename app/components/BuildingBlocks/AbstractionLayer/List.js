import React, { Component } from 'react';
import { connect } from 'react-redux';
import { VariableSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { Theme } from '../../../Themes/Themes';
import type { CommandModel, ComponentInterface } from '../../../Models/model.utils';

import ReactList from 'react-list';
import ResizeObserver from 'react-resize-observer';

const Row = (elements: any, reverse : boolean = false) => ({ index, style }) => {
	var i = !reverse ? index : elements.length - index - 1;
	return (<div style={style}> {elements[i]} </div>);
};


const parentDiv = {
	width: '100%',
	height: '100%'
};

interface FastListProps extends ComponentInterface {
	elements: JSX.Element[];
	elementSize: number | () => number;
	reverse : boolean;
}


// This list is for you to be able to make long lists,
// You need to provide the sizes of the elements
export class FastList extends React.Component<FastListProps, any> {
	divElement;

	constructor(props) {
		super(props);

		this.state = {
			height: 100,
			width: 100
		};
	}

	componentDidMount() {
		// const height = this.divElement.clientHeight;
		// console.log('heightheight', height);
		// this.setState({ height });
	}


	render() {
		const { elements = [], elementSize, reverse = false} = this.props;
		const { height, width } = this.state;

		let getSize = elementSize;
		if (typeof elementSize === 'number')
			getSize = () => elementSize;

		// return (
		// 	<ReactList
		// 		itemRenderer={(index, key) => elements[index] }
		// 		length={elements.length}
		// 		type='uniform'
		// 	/>
		// );
		return (
			<>
				<ResizeObserver onResize={(rect) => {
				console.log("w h", { width: rect.width, height: rect.height });
				this.setState({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>
				<VariableSizeList
					itemCount={elements.length}
					height={height}
					width={width}
					itemSize={getSize}>
					{Row(elements, reverse)}
				</VariableSizeList>
			</>
		);
	}
}
