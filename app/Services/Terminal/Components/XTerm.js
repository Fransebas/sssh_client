import * as React from 'react';
import { Terminal } from 'xterm';
import className from 'classnames';
import './XTerm.css';
import * as fit from 'xterm/lib/addons/fit/fit';
import { connect } from 'react-redux';
import '../../../../node_modules/xterm/dist/xterm.css';
import ResizeObserver from 'react-resize-observer';

import terminal from '../../../Services/Terminal';

import { sshClient } from '../../../Services/utils';
import { terminalList } from '../../../NonReduxServices/TerminalKeeper/TerminalKeeper';
import { erase, LogTime } from '../../../DebugUtils';


class XTerm extends React.Component {
	xterm : Terminal;
	container: JSX.Element;

	constructor(props, context) {
		console.log("XTerm constructor");
		super(props, context);
		this.state = {
			isFocused: false
		};


	}

	applyAddon(addon) {
		Terminal.applyAddon(addon);
	}


	async init(){
		// TODO this only work once
		this.sshClient = sshClient;
		this.xterm = new Terminal();

		this.xterm.open(this.container);

		this.xterm.on('data', this.onInput);
		this.xterm.on('resize', this.onResize);

		console.log("How many?");
		this.xterm.attachCustomKeyEventHandler((e) => {
			// Ctrl + Shift + C
			console.log("Pressed key", e.key);
			console.log("Pressed keyCode", e.keyCode);
			if (e.ctrlKey && e.shiftKey && (e.keyCode == 3)) {
				document.execCommand('copy');
				return false;
			}

			if (e.ctrlKey && e.shiftKey && (e.keyCode == 22)) {
				document.execCommand('paste');
				return false;
			}
		});

		console.log("yoh");
		await this.sshClient.openChannel('terminal', (data) => {
			this.xterm.write(data);
		});
		await this.sshClient.openChannel("terminal.resize", () => {});
	}



	componentDidMount() {
		const {dispatch} = this.props;
		//this.xterm = terminalList.link('abc', this.container);
		this.init().then();

		dispatch(terminal.dispatchActions().gettingPWD());

		if (this.props.addons) {
			this.props.addons.forEach(s => {
				const addon = require(`xterm/dist/addons/${s}/${s}.js`);
				Terminal.applyAddon(addon);
			});
		}
		Terminal.applyAddon(fit);

		this.xterm.on('focus', this.focusChanged.bind(this, true));
		this.xterm.on('blur', this.focusChanged.bind(this, false));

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
		this.onResize();
	}

	componentWillUnmount() {
		// is there a lighter-weight way to remove the cm instance?
		this.xterm.dispose();
	}

	// componentWillReceiveProps(nextProps) {
	//     if (nextProps.hasOwnProperty('value')) {
	//         this.setState({ value.value });
	//     }
	// }

	shouldComponentUpdate(nextProps, nextState) {
		const { dispatch } = this.props;
		if (nextProps.command) {
			this.onInput(nextProps.command);
			dispatch(terminal.dispatchActions().erase());
			return false;
		}
		if (nextProps.resize !== this.props.resize) {
			this.onResize();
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
		if (sshClient.isConnected)
			sshClient.sendInChannel('terminal', data);
		this.props.onInput && this.props.onInput(data);
	};

	onResize() {
		// Send a socket message here of a resize
		console.log("Xterm resize");
		if (this.xterm) {
			this.xterm.fit();
			console.log("Xterm resize2");
			sshClient.sendRequest('terminal.resize', JSON.stringify({
				X: this.container.clientWidth,
				Y: this.container.clientHeight,
				Cols: this.xterm.cols,
				Rows: this.xterm.rows
			}));

			//this.xterm.resize(Math.round(this.xterm.cols), Math.round(this.xterm.rows));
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

	render() {
		const terminalClassName = 'myTerminal';
		this.onResize();
		return (

			<div id={terminalClassName} ref={ref => (this.container = ref)} className={terminalClassName}>
				<ResizeObserver onResize={() => this.onResize()}> </ResizeObserver>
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
