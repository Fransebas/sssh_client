import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../Models/model.utils';

import { editors } from '../../Services/TextEditor/TextEditorService/TextEditorService';
import { CommandLine } from '../BuildingBlocks/CommandLine/CommandLine';
import { initialState } from '../../Services/SSH/ssh.reducer';
import { textEditorActions } from '../../Services/TextEditor/textEditor.actions';

export interface TextEditorProps extends DispatchableComponentInterface {

}


class TextEditor extends React.Component<TextEditorProps, any> {

	container;

	constructor(props){
		super(props);
		this.state = {
			prompt : ":",
			inputSuggest : "",
			state : "cmnd",
			stdout : "Hello"
		}
	}

	process(cmnd : string){
		const { dispatch } = this.props;
		const { state } = this.state;
		switch (state) {
			case "save":
				this.processSave(cmnd);
				break;
			case "path":
				dispatch(textEditorActions.save(cmnd));
				this.setState({stdout : `File Saved`, prompt : ":", inputSuggest : "", state:"cmnd"});
				break;
			default:
				this.processCmnd(cmnd)
		}
	}

	processCmnd(cmnd : string){
		switch (cmnd) {
			case "save":
				this.setState({prompt : "Proceed to save file? (Y/N): ", inputSuggest : "", state:"save"});
				break;
			default:
				this.setState({stdout : `Command ${cmnd} doesn't exist`, prompt : ":", inputSuggest : ""});
		}
	}

	processSave(cmnd : string){
		const { path } = this.props;
		var cmndCap = cmnd.toUpperCase();
		if (cmndCap === "Y" || cmndCap === "YES"){
			this.setState({prompt : "Write Path: ", inputSuggest : path, state: "path"});
		} else if (cmndCap === "N" || cmndCap === "NO") {
			this.setState({state: "cmnd"});
		} else {
			this.setState({prompt : "Use Y or N (Y/N): ", inputSuggest : ""});
		}
	}

	componentDidMount() {
		editors.link('abc', this.container);
	}

	render() {
		const { stdout, prompt, inputSuggest } = this.state;

		console.log("State change!!!!");

		return (
			<div style={{
				height: '100%'
			}}>
				<div style={{
					height: '85%',
					width: '100%'
				}} ref={ref => (this.container = ref)}>
				</div >
				<div style={{
					height: '15%',
					width: '100%'
				}}>
					<CommandLine stdout={stdout} onCommand={(cmnd : string) => this.processCmnd(cmnd)} prompt={prompt} inputSuggest={inputSuggest} rows={2} scrollback={1}/>
				</div>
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

class TextEditorCommands extends React.Component<TextEditorProps, any> {

	shouldComponentUpdate(nextProps, nextState) {
		if (!prompt || nextProps.prompt === ""){
			return false;
		}

	}

	render(){

	}
}

{
	"save" : {}
}

