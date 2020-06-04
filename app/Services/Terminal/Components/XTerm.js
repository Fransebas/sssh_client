import * as React from 'react';
import { Terminal } from 'xterm';
import className from 'classnames';
import './XTerm.css';
import * as fit from 'xterm/lib/addons/fit/fit';
import { connect } from 'react-redux';
import '../../../../node_modules/xterm/dist/xterm.css';

import terminal from '../../../Services/Terminal';

import { sshClient } from '../../../Services/utils';
import { erase, LogTime } from '../../../DebugUtils';
import { IOChannelWrapper } from '../../../NonReduxServices/SSH/SSSHClient';
import Measure from 'react-measure';
import TerminalBar from './TerminalBar';
import { Layout2 } from '../../../components/BuildingBlocks/GUI/Layouts/Layout2';

import ResizeObserver from 'react-resize-observer';

class Observer extends React.Component {


	componentDidUpdate() {
		const { callback } = this.props;
		callback && callback();
	}

	render() {
		return (<></>);
	}
}


class XTerm extends React.Component {
	xterm: Terminal;
	container: JSX.Element;
	terminalChannel = null;
	resizeChannel = null;

	constructor(props, context) {
		super(props, context);
		this.state = {
			isFocused: false,
			height: 100,
			width: 100,
			hasResized: false

		};


	}

	applyAddon(addon) {
		Terminal.applyAddon(addon);
	}


	async init() {
		// TODO this only work once
		this.sshClient = sshClient;
		this.xterm = new Terminal({
			fontFamily: 'Ubuntu Mono, courier-new, courier, monospace'
		});

		this.xterm.open(this.container);

		this.onResize = this.onResize.bind(this);

		this.xterm.on('data', this.onInput);
		this.xterm.on('resize', this.onResize);

		this.xterm.attachCustomKeyEventHandler((e) => {
			// Ctrl + Shift + C
			if (e.ctrlKey && e.shiftKey && (e.keyCode == 3)) {
				document.execCommand('copy');
				return false;
			}

			if (e.ctrlKey && e.shiftKey && (e.keyCode == 22)) {
				document.execCommand('paste');
				return false;
			}
		});

		await this.sshClient.openChannel('terminal', (channel) => {
			this.terminalChannel = channel;
			this.terminalChannel.onInput((data) => {
				this.xterm.write(data);
			});
		});
		await this.sshClient.openChannel('terminal.resize', (channel) => {
			this.resizeChannel = channel;
			//this.onResize();
		});
	}

	onPWDChannel(channel: IOChannelWrapper) {
		const { dispatch } = this.props;
		channel.onInput((pwd) => {
			dispatch(terminal.dispatchActions().processPWD(pwd));
		});
	}



	componentDidMount() {
		const { dispatch } = this.props;
		//this.xterm = terminalList.link('abc', this.container);
		this.init().then();

		dispatch(terminal.dispatchActions().gettingPWD((channel) => this.onPWDChannel(channel)));

		if (this.props.addons) {
			this.props.addons.forEach(s => {
				const addon = require(`xterm/dist/addons/${s}/${s}.js`);
				Terminal.applyAddon(addon);
			});
		}
		Terminal.applyAddon(fit);

		this.xterm.on('focus', this.focusChanged.bind(this, true));
		this.xterm.on('blur', this.focusChanged.bind(this, false));

		//this.xterm.fit();

		fit.fit(this.xterm);

		if (this.props.onContextMenu) {
			this.xterm.element.addEventListener('contextmenu', this.onContextMenu.bind(this));
		}
		if (this.props.onInput) {
			this.xterm.on('data', this.onInput);
		}
		if (this.props.value) {
			this.xterm.write(this.props.value);
		}
	}

	componentWillUnmount() {
		// is there a lighter-weight way to remove the cm instance?
		this.xterm.dispose();
	}

	shouldComponentUpdate(nextProps, nextState) {
		const { dispatch } = this.props;
		if (nextState.height !== this.state.height || nextState.width !== this.state.width){
			return true;
		}
		if (nextProps.command) {
			this.onInput(nextProps.command);
			dispatch(terminal.dispatchActions().erase());
			return false;
		}
		if (nextProps.hasOwnProperty('value') && nextProps.value != this.props.value) {
			if (this.xterm) {
				this.xterm.clear();
				setTimeout(() => {
					this.xterm.write(nextProps.value);
				}, 0);
			}
		}
		return false;
	}

	getTerminal() {
		return this.xterm;
	}

	write(data) {
		this.xterm && this.xterm.write(data);
	}

	writeln(data) {
		this.xterm && this.xterm.writeln(data);
	}

	focus() {
		if (this.xterm) {
			this.xterm.focus();
		}
	}

	focusChanged(focused) {
		this.setState({
			isFocused: focused
		});
		this.props.onFocusChange && this.props.onFocusChange(focused);
	}

	onInput = data => {
		this.terminalChannel && this.terminalChannel.write(data);
		this.props.onInput && this.props.onInput(data);
	};

	onResize() {
		const { height, width } = this.state;
		// Send a message to the server that the screen has resized
		if (this.xterm) {
			var body = JSON.stringify({
				X: width,
				Y: height - 26,
				Cols: this.xterm.cols,
				Rows: this.xterm.rows
			});
			this.resizeChannel && this.resizeChannel.write(body);
		}
	}

	setOption(key, value) {
		this.xterm && this.xterm.setOption(key, value);
	}

	refresh() {
		this.xterm && this.xterm.refresh(0, this.xterm.rows - 1);
	}

	onContextMenu(e) {
		this.props.onContextMenu && this.props.onContextMenu(e);
	}

	// componentDidUpdate(){
	// 	this.xterm && this.xterm.fit();
	// }

	render() {
		const { height } = this.state;
		const terminalClassName = 'myTerminal';

		console.log("height", height);
		this.xterm && this.xterm.fit();

		return (
			<div
				//ref={measureRef}
				style={{
					height: '100%',
					width: '100%'
				}}>
				<ResizeObserver
					onResize={(rect) => {
						console.log("rect", rect);
						this.setState({
							width: rect.width,
							height: rect.height,
							hasResized: true
						});
						this.xterm && this.xterm.fit();
					}}

				/>


				<div style={{
					height: height - 26,
					width: '100%'
				}} id={terminalClassName} ref={ref => (this.container = ref)}
				     className={terminalClassName}>
				</div>
				<div  style={{
					height: 25,
					width: '100%'
				}}>
					<TerminalBar size={25}/>
				</div>
			</div>

		);
	}
}

function mapStateToProps(state) {
	return {
		...state.terminal,
		...state.disconnect
	};
}

export default connect(mapStateToProps)(XTerm);

export { Terminal, XTerm };
