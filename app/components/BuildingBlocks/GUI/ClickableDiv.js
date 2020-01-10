import React, { Component, useState } from 'react';
import type { ComponentInterface } from '../../../Models/model.utils';
import { Theme } from '../../../Themes/Themes';

const styleHover = {
	backgroundColor: "#646464",
	cursor: "pointer"
};

const styleNoHover = {
	backgroundColor: Theme.plugin.backgroundColor,
	cursor: "pointer"
};


interface ClickableDivInterface extends ComponentInterface {
	styleOnHover? : React.CSSProperties;
	onDoubleClick? : (e?:any) => void;
	onClick? : (e?:any) => void;
}

export function ClickableDiv({ children, style, styleOnHover = styleHover , onDoubleClick, onClick } : ClickableDivInterface) {
	const [ hover, setHover ] = useState(false);
	var hoverStyle = hover ? styleOnHover: styleNoHover;

	return (
		<div style={{...hoverStyle, ...style}}
		     onMouseOver={() => setHover(true)}
		     onMouseOut={() => setHover(false)}
		     onClick={onClick}
		     onDoubleClick={onDoubleClick}>
			{ children }
		</div>
	);
}
