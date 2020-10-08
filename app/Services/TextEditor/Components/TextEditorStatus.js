import React from "react";
import { Layout2 } from '../../../components/BuildingBlocks/GUI/Layouts/Layout2';
import { Theme } from '../../../Themes/Themes';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';

interface TextEditorStatusProps {
	path : string
}

export class TextEditorStatus extends React.Component<TextEditorStatusProps> {


	render(){
		const { path } = this.props;

		//console.log("path", path)

		return (
			<div style={{
				height : "100%",
				width : "100%",
				fontFamily : Theme.fontFamily
			}} >
				<Layout2 side={"width"}>
					<>{path ? path : "No path selected"}</>
					<CIconButton buttonPadding={"0"} style={{
						fontSize:"14px",
						padding:"0"
					}} size={30} type={"save"}/>
				</Layout2>
			</div>
		);
	}
}
