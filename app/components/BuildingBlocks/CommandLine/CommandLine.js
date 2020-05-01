import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';

import ResizeObserver from 'react-resize-observer';
import { Terminal } from 'xterm';
import * as fit from 'xterm/lib/addons/fit/fit';
import LocalEchoController from './LocalEchoController';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';
import { Queue } from '../../../NonReduxServices/Collections/Queue.src';
import Measure from 'react-measure';


export interface CommandLineProps extends DispatchableComponentInterface {
	/**
	 * The number of rows in the terminal.
	 */
	rows?: number;

	/**
	 * The amount of scrollback in the terminal. Scrollback is the amount of
	 * rows that are retained when lines are scrolled beyond the initial
	 * viewport.
	 */
	scrollback?: number;


	/**
	 * Callback when a command is typed
	 * */
	onCommand: (cmnd: string) => string;

	inputSuggest?: string;
	prompt?: string;
	stdout?: string;
	getInputManager: (im: InputManager) => void;
}


class CommandLine extends React.Component<CommandLineProps, any> {

	xterm: Terminal;
	container: JSX.Element;
	localEcho;
	xterm;

	inputManager: InputManager;

	constructor(props) {
		super(props);
		this.state = {
			prompt: ':',
			inputSuggest: '',
			state: 'cmnd',
			stdout: '',
			width: 100,
			height: 100
		};
	}

	componentWillMount() {
		const { dispatch } = this.props;

	}


	readPrompt() {
		const { onCommand } = this.props;
		this.localEcho.read(':', '> ', '')
			.then(input => {
				//onCommand && this.localEcho.write(onCommand(input));
				this.inputManager.onInput(input);
				this.readPrompt();
			})
			.catch(error => alert(`Error reading: ${error}`));
	}

	componentDidMount() {
		const { getInputManager, dispatch } = this.props;
		var options = {};
		if (this.props.rows)
			options["row"] = this.props.rows;
		if (this.props.scrollback)
			options["scrollback"] = this.props.scrollback;
		console.log("options",options);
		this.xterm = new Terminal(options);
		this.xterm.open(this.container);
		Terminal.applyAddon(fit);
		fit.fit(this.xterm);

		this.inputManager = new InputManager((s) => this.setState(s), dispatch, (d) => this.write(d));


		// Create a local echo controller
		this.localEcho = new LocalEchoController(this.xterm);

		getInputManager && getInputManager(this.inputManager);


		//this.readPrompt();
		this.initTerm();
	}

	write(data) {
		this.localEcho.println(data);
	}

	initTerm() {
		const { onCommand } = this.props;
		const { stdout, prompt = '', inputSuggest = '' } = this.state;

		//this.localEcho.println(stdout);
		this.localEcho.read(prompt, '> ', inputSuggest)
			.then(input => {
				this.inputManager.onInput(input);
				//onCommand && this.localEcho.write(onCommand(input));
			})
			.catch(error => alert(`Error reading: ${error}`));
	}

	onResize() {
		const { width, height } = this.state;
		if (this.container) {
			console.log("container", this.container.clientHeight);
			console.log("container", this.container.clientWidth);
			if (this.container.clientHeight > 0 && this.container.clientWidth > 0) {
				console.log("clientHeight")
				this.xterm && this.xterm.fit();
			}
		}
	}


	render() {
		const terminalClassName = 'myTerminal';

		if (this.xterm)
			this.initTerm();

		return (
			<Measure
				bounds
				onResize={contentRect => {
					this.setState({
						width: contentRect.bounds.width,
						height: contentRect.bounds.height
					});
					this.onResize();
				}}
			>
				{({ measureRef }) => (
					<div ref={measureRef} style={{
						width: "100%",
						height: "100%",
					}}>
						<div id={terminalClassName} ref={ref => (this.container = ref)} className={terminalClassName}/>
					</div>
				)}
			</Measure>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(CommandLine);


export class InputManager {
	promises: Queue = new Queue();
	setState: (state: any) => void;

	dispatchf;

	write;

	constructor(setState, dispatch, write) {
		this.setState = setState;
		this.dispatchf = dispatch;
		this.write = write;
	}

	nextInput(): Promise {
		var promise = new Promise((resolve, reject) => {
			this.promises.enqueue({ resolve, reject });
		});
		return promise;
	}

	dispatch(action): Promise {
		return new Promise((resolve, reject) => {
			var fakeDispatch = (action2) => {
				console.log('action2', action2);
				if (!action2.type.includes('_PENDING')) {
					if (action2.type.includes('_FAILURE')) {
						reject(action2);
					}
					resolve(action2);
				}
				this.dispatchf(action2);
			};

			if (action instanceof Function) {
				action(fakeDispatch);
			} else {
				resolve(action);
				this.dispatchf(action);
			}
		});
	}

	write(stdout) {
		this.write(stdout);
	}

	read(inputSuggest, prompt = ':') {
		this.setState({ inputSuggest, prompt });
		return this.nextInput();
	}

	onInput(input: string) {
		if (!this.promises.isEmpty()) {
			var { resolve, reject } = this.promises.dequeue();
			if (input === '^c')
				reject(input);
			else
				resolve(input);
		} else {
			console.log('No one is waiting for input');
		}
	}
}
