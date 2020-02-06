import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';

import { editors } from '../TextEditorService/TextEditorService';
import CommandLine, { InputManager } from '../../../components/BuildingBlocks/CommandLine/CommandLine';
import { textEditorActions } from '../textEditor.actions';
import ResizeObserver from "react-resize-observer";

export interface TextEditorProps extends DispatchableComponentInterface {

}


class TextEditor extends React.Component<TextEditorProps, any> {

	container;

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

	render() {
		const { stdout, prompt, inputSuggest, height } = this.state;

		return (
			<div style={{
				height: '100%',
			}}>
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

	constructor(dispatch, inputManager: InputManager, editor: TextEditor) {
		this.inputManager = inputManager;
		this.dispatch = dispatch;
		this.editor = editor;
	}

	async start() {
		while (true) {
			var cmnd = await this.inputManager.nextInput();
			if (cmnd === 'save') {
				this.inputManager.write('Filename to save', this.editor.getPath(), ':');
				var path = await this.inputManager.nextInput();

				this.inputManager.write(`Saving file to ${path}`, '', 'Continue? (Y/N):');
				var res = null;
				while (!res) {
					res = await this.inputManager.nextInput();
					if (isStrYES(res)) {
						try {
							var saveRes = await this.inputManager.dispatch(textEditorActions.save(path, this.editor.getValue()));
							console.log('saveRes  = ', saveRes);
							this.inputManager.write(`FileSaved`, '');
						} catch (e) {
							console.log('error', e);
							this.inputManager.write(`Error saving the file`, '');
						}
					} else if (isStrNO(res)) {
						this.inputManager.write(``, '');
					} else {
						this.inputManager.write(`Type Y or N`, '');
						res = null;
					}
				}
			} else if (cmnd === '' || cmnd === ' ') {
				this.inputManager.write(``, '');
			} else {
				this.inputManager.write(`Command ${cmnd} doesn't exist`, '');
			}
		}
	}
}

function isStrYES(str) {
	return str.toUpperCase() === 'Y' || str.toUpperCase() === 'YES';
}

function isStrNO(str) {
	return str.toUpperCase() === 'N' || str.toUpperCase() === 'NO';
}
