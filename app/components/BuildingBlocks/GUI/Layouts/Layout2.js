import React from 'react';



import ResizeObserver from 'react-resize-observer';
import type { ComponentInterface } from '../../../../Models/model.utils';
import Measure from 'react-measure';



export interface Layout2Props extends ComponentInterface {
	side?: "height" | "width";
}

export interface Layout2State {

}

export class Layout2 extends React.Component<Layout2Props, Layout2State> {

	constructor(props) {
		super(props);
		this.state = {
			width: 100,
			height: 100
		};
	}


	render() {
		const { side = "height", children, style = {} } = this.props;
		const { width, height } = this.state;

		if (side !== "height" && side !== "width"){
			throw "Invalid option";
		}

		var otherSide = side === "height" ? "width" : "height";

		var sizes = {
			width,
			height
		};

		var children2 = children;
		if (!Array.isArray(children2))
			children2 = [children2];

		var sizeLeft = sizes[side];
		children2.forEach((element: JSX.Element) =>  {

			if (!element)
				return;

			var s = 1;
			if (element.props && element.props.size){
				s = element.props.size;
			}
			sizeLeft = Math.max(0,sizeLeft - s);
		});

		var weight = 0;
		children2.forEach((element: JSX.Element) =>  {
			if (!element)
				return;

			// if size if defined, then not weight
			if (!(element.props && element.props.size)) {
				var w = 1;
				if (element.props && element.props.weight){
					w = element.props.weight;
				}
				weight += w;
			}
		});

		const items = children2.map((element: JSX.Element) => {
			if (!element)
				return;

			var size = 0;
			if (element.props && element.props.size) {
				size = element.props.size;
			} else {
				var w = 1;
				if (element.props && element.props.weight){
					w = element.props.weight;
				}
				size = sizeLeft*(w/weight);
			}

			var style2 = {};
			if (side === "width"){
				style2["float"] = "left";
			}

			return <div className="item" style={{
				[side] : size,
				[otherSide] : "100%",
					...style2
			}}> {element} </div>;
		});


		return (
			<Measure
				bounds
				onResize={contentRect => {
					this.setState({
						width: contentRect.bounds.width,
						height: contentRect.bounds.height
					});
				}}
			>
				{({measureRef}) => (
					<div ref={measureRef} {...this.props} style={{
						// [side]: '100%',
						height : "100%",
						witdh : "100%",
						position:"relative",
						...style,
					}}>
						{items}
					</div>
				)}
			</Measure>

		);
	}
}
