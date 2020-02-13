import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';

import { editors } from '../TextEditorService/TextEditorService';
import CommandLine, { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import { textEditorActions } from '../textEditor.actions';
import ResizeObserver from "react-resize-observer";
import FileSelector from '../../LocalFiles/Components/FileSelector';
import { SaveCommand } from './SaveCommand';
import { LocalSaveCommand } from './LocalSaveCommand';

export interface TextEditorProps extends DispatchableComponentInterface {

}


class TextEditor extends React.Component<TextEditorProps, any> {

	container;
	activateFileSelector;
	localFileSelectedPromise;

	constructor(props) {
		super(props);
		this.state = {
			prompt: ':',
			inputSuggest: '',
			state: 'cmnd',
			stdout: 'Hello',
			height:0
		};
	}

	getPath() {
		const { path } = this.props;
		console.log("path = ", path);
		return path;
	}

	getValue() {
		return editors.getValue()
	}

	onInputManager(inputManager: InputManager) {
		const { path, dispatch } = this.props;
		var commands = new TextEditorCommands(dispatch, inputManager, this);
		commands.start().then();
	}

	componentDidMount() {
		editors.link('abc', this.container);
	}

	sizeChange({width, height}){
		this.setState({height})
	}

	// Return a promise with the selected file
	selectLocalFile() : Promise<string> {
		// Show file selector
		this.activateFileSelector();
		return new Promise((resolve, reject) => {
			this.localFileSelectedPromise = {resolve, reject};
		});
	}

	localFileSelected(path){
		var {resolve, reject} = this.localFileSelectedPromise;
		resolve(path);
	}

	render() {
		const { stdout, prompt, inputSuggest, height } = this.state;

		return (
			<div style={{
				height: '100%',
			}}>
				<FileSelector isFolder={false} visible={false} activate={(f) => this.activateFileSelector = f} onChange={(path) => this.localFileSelected(path)}> </FileSelector>
				<ResizeObserver onResize={(rect) => {
					this.sizeChange({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>

				<div style={{
					height : height - 40 + 1
				}} ref={ref => (this.container = ref)}>
				</div>
				<div style={{
					height: '40px'
				}}>
					<CommandLine getInputManager={(im) => this.onInputManager(im)} rows={3} scrollback={1}/>
				</div>
			</div>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state.textEditor
	};
}

export default connect(mapStateToProps)(TextEditor);

class TextEditorCommands {

	inputManager: InputManager;
	dispatch;
	editor: TextEditor;
	commands = { [name] : EditorCommand };

	constructor(dispatch, inputManager: InputManager, editor: TextEditor) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
	}

	async start() {
		while (true) {
			var cmnd = await this.inputManager.nextInput();
			var args = cmnd.match(/\S+/g);
			var yargs = require("yargs")(args);
			if (args[0] in this.commands){
				var exec = this.commands[args[0]];
				exec.init(this.dispatch, this.inputManager, this.editor, yargs);
				await exec.start();
			} else if (cmnd === '' || cmnd === ' ') {
				this.inputManager.write(``, '');
			} else {
				this.inputManager.write(`Command ${args[0]} doesn't exist`, '');
			}
		}
	}
}


class EditorCommand {

	init(dispatch, inputManager: InputManager, editor: TextEditor, yargs){
		throw "init not implemented";
	}

	/** Return the name of the command
	 * */
	commandName() : string{
		throw "No name for command provided";
	}

	async start(){
		throw "start not implemented";
	}
}

function isStrYES(str) {
	return str.toUpperCase() === 'Y' || str.toUpperCase() === 'YES';
}

function isStrNO(str) {
	return str.toUpperCase() === 'N' || str.toUpperCase() === 'NO';
}
