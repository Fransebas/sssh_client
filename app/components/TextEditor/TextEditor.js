import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../Models/model.utils';
import type { SessionModel } from '../../Models/Session';
import ssh from '../../Services/SSH';
import { Session } from '../BuildingBlocks/Session/Session';
import { HorizontalLayout, VerticalLayout } from '../BuildingBlocks/GUI/Layouts/Layouts';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';
import { ClickableDiv } from '../BuildingBlocks/GUI/ClickableDiv';
import { editors } from '../../Services/TextEditor/TextEditorService/TextEditorService';

export interface TextEditorProps extends DispatchableComponentInterface {

}


class TextEditor extends React.Component<TextEditorProps, any> {

	container;

	componentDidMount(){
		editors.link("abc", this.container)
	}

	render() {

		return (
			<div style={{
				height:"100%",
				width:"100%",
			}} ref={ref => (this.container = ref)}>
			</div>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(TextEditor);



