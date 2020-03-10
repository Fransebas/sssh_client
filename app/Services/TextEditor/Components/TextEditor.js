import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';

import { Editors, editors } from '../TextEditorService/TextEditorService';
import CommandLine, { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import ResizeObserver from "react-resize-observer";
import FileSelector from '../../LocalFiles/Components/FileSelector';
import { SaveCommand } from './SaveCommand';
import { EditorCommand } from './types';
import { HelpCommand } from './Help';
import { FindCommand } from './Find';
import { ReplaceCommand } from './Replace';
import { GotoCommand } from './goto';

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

	getEditor() : Editors  {
		return editors;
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
	commands : { [name] : EditorCommand } = {};

	constructor(dispatch, inputManager: InputManager, editor: TextEditor) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;

		var commandList : EditorCommand[] = [
			new SaveCommand(),
			new FindCommand(),
			new ReplaceCommand(),
			new GotoCommand()
		];
		var helpCommand = new HelpCommand(commandList);
		commandList.push(helpCommand);

		// test
		commandList.forEach((command : EditorCommand) => {
			var aliases = command.nameAndAlias();
			aliases.forEach(name => {
				this.commands[name] = command;
			})
		});
	}

	async start() {
		const commander = require('commander');
		this.inputManager.write(`Type a command or help for a list of command`);
		while (true) {
			try {
				var cmnd = await this.inputManager.read("");
			} catch (e) {

			}

			var args = cmnd.match(/\S+/g);
			if(cmnd === '' || cmnd === ' '){
				continue;
			}

			if (args[0] in this.commands){

				var exec = this.commands[args[0]];

				const program = new commander.Command();

				program.on('--help', function(){
					console.log("what?");
				});
				program.exitOverride((e) => {
					this.inputManager.write(e.message);
				});


				exec.yargsOptions(program);
				program.helpOption("-", ' ');
				program.parse(["ssshclient",...args]);


				exec.init(this.dispatch, this.inputManager, this.editor);
				try {
					await exec.start(program);
				} catch (e) {
					console.log(e);
				}

				this.inputManager.write(`Type a command or help for a list of command`);
			} else {
				this.inputManager.write(`Command ${args[0]} doesn't exist`);
			}
		}
	}
}
