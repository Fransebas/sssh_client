
import React from 'react';
import { Theme } from '../../../Themes/Themes';

const pstyle = {
	color : Theme.error.color,
	margin : "0",
	padding : "5px",
	fontSize : "14px",
	fontWeight: "bold"
};

export function ErrorText({ children, style }) {
	return (
		<p style={{...pstyle, ...style}}>
			{children}
		</p>
	);
}
