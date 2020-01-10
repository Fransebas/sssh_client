import type { ComponentInterface } from '../../../../Models/model.utils';
import React from 'react';

interface LayoutProps extends ComponentInterface {
	onClick?: (e?: any) => void;
	parentDivStyle?: React.CSSProperties;
}

const childStyle = {
	flexShrink: 1,
	//flex: 1
};

function BaseLayout({ parentDivStyle, children, style = {}, fill=false }: LayoutProps) {
	var children2 = children;
	if (!Array.isArray(children2))
		children2 = [children2];
	const items = children2.map((element: JSX.Element) => {
		var flex = 1;
		var style = {...childStyle};
		if (element.props && element.props.flex){
			flex = element.props.flex;
			style = {...style, flex}
		}
		return <div className="item" style={style}> {element} </div>;
	});
	return (
		<div style={{ ...parentDivStyle, ...style }}>
			{items}
		</div>
	);
}

export function HorizontalLayout({ children, style = {}, center }: ComponentInterface) {
	var justifyContent = "center";
	if (!center)
		justifyContent = 'space-between';
	const parentDivStyle = {
		display: 'flex',
		flexDirection: 'row',
		justifyContent,
		alignContent: 'center',
		width:"100%",
		height:"100%",
		//backgroundColor:Theme.plugin.backgroundColor
	};
	return <BaseLayout parentDivStyle={parentDivStyle} style={style}>{children}</BaseLayout>;
}

export function VerticalLayout({ children, style = {} }: ComponentInterface) {
	const parentDivStyle = {
		display: 'block',
		//flexDirection: 'column',
		//justifyContent: 'space-between',
		//alignContent: 'center',
		height:"100%",
		width:"100%",
		//backgroundColor:Theme.plugin.backgroundColor
	};
	var children2 = children;
	if (!Array.isArray(children2))
		children2 = [children2];
	var weight = 0;
	children2.forEach((element: JSX.Element) =>  {
		var flex = 1;
		if (element.props && element.props.flex){
			flex = element.props.flex;
		}
		weight += flex;
	});
	const items = children2.map((element: JSX.Element) => {
		var flex = 1;
		if (element.props && element.props.flex){
			flex = element.props.flex;
		}
		var style = {flex, ...childStyle};
		style['height'] = "" + (100*(flex/weight)) + "%";
		return <div className="item" style={style}> {element} </div>;
	});
	return (
		<div style={{ ...parentDivStyle, ...style }}>
			{items}
		</div>
	);
}
