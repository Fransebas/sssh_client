
import React, { Component, Dispatch } from 'react';
import { connect } from 'react-redux';

import ResizeObserver from "react-resize-observer";
import { Terminal } from 'xterm';
import * as fit from 'xterm/lib/addons/fit/fit';
import LocalEchoController from './LocalEchoController';
import type { DispatchableComponentInterface } from '../../../Models/model.utils';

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
	onCommand : (cmnd : string) => string;

	inputSuggest? : string;
	prompt? : string;
	stdout? : string;
}


export class CommandLine extends React.Component<CommandLineProps, any> {

	xterm : Terminal;
	container : JSX.Element;
	localEcho;
	xterm;

	componentWillMount() {
		const { dispatch } = this.props;

	}

	// readPrompt(){
	// 	const { onCommand } = this.props;
	// 	this.localEcho.read(":", "> ", "hello")
	// 		.then(input => {
	// 			alert(`User entered: ${input}`);
	// 			onCommand && this.localEcho.write(onCommand(input));
	// 			this.readPrompt();
	// 		})
	// 		.catch(error => alert(`Error reading: ${error}`));
	// }

	componentDidMount() {
		this.xterm = new Terminal({ rows :this.props.rows, scrollback : this.props.scrollback});
		this.xterm.open(this.container);
		Terminal.applyAddon(fit);
		fit.fit(this.xterm);

		// Create a local echo controller
		this.localEcho = new LocalEchoController(this.xterm);

		this.initTerm();
	}

	initTerm(){
		const {onCommand} = this.props;
		const { stdout, prompt = "", inputSuggest = "" } = this.props;

		this.localEcho.println(stdout);
		this.localEcho.read(prompt, "> ", inputSuggest)
			.then(input => {
				//alert(`User entered: ${input}`);
				console.log(`User entered: ${input}`);
				onCommand && this.localEcho.write(onCommand(input));
			})
			.catch(error => alert(`Error reading: ${error}`));
	}

	onResize(){}


	render() {
		const terminalClassName = 'myTerminal';

		console.log("command line props!", this.props);

		if (this.xterm)
			this.initTerm();

		return (
			<React.Fragment>
				<div id={terminalClassName} ref={ref => (this.container = ref)} className={terminalClassName}>
					<ResizeObserver onResize={() => this.onResize()}> </ResizeObserver>
				</div>
			</React.Fragment>

		);
	}
}




