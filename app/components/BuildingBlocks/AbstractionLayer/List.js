import React, { Component } from 'react';
import { connect } from 'react-redux';
import { VariableSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { Theme } from '../../../Themes/Themes';
import type { CommandModel, ComponentInterface } from '../../../Models/model.utils';

const Row = (elements: any) => ({ index, style }) => {
	return (<div style={style}> {elements[index]} </div>);
};


const parentDiv = {
	width: '100%',
	height: '100%'
};

interface FastListProps extends ComponentInterface {
	elements: JSX.Element[];
	elementSize: number | () => number;
}


// This list is for you to be able to make long lists,
// You need to provide the sizes of the elements
export class FastList extends React.Component<FastListProps, any> {
	divElement;

	constructor(props) {
		super(props);

		this.state = {
			height: 1
		};
	}

	componentDidMount() {
		// const height = this.divElement.clientHeight;
		// console.log('heightheight', height);
		// this.setState({ height });
	}

	render() {
		const { elements = [], elementSize } = this.props;
		const { height } = this.state;

		let getSize = elementSize;
		if (typeof elementSize === 'number')
			getSize = () => elementSize;


		console.log('this.state.height', height);

		console.log('elements', elements);
		console.log('elements.length', elements.length);
		return (
			<AutoSizer>
				{
					({ height, width }) =>(
						<VariableSizeList
							itemCount={elements.length}
							height={height}
							width={width}
							itemSize={getSize}>
							{Row(elements)}
						</VariableSizeList>)
				}
			</AutoSizer>

		);
	}
}
