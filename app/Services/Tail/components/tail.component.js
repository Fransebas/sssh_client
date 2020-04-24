import React from 'react';
import { connect } from 'react-redux';
import Tail from '../index';
import { IOChannelWrapper } from '../../../NonReduxServices/SSH/SSSHClient';

import ResizeObserver from 'react-resize-observer';

import { Components } from '../index';


class TailComponent extends React.Component<any, any> {

	inputManager;
	channel;

	constructor(props) {
		super(props);
		this.state = {
			height: 0,
			path: ''
		};
	}


	onInputManager(inputManager: InputManager) {
		this.inputManager = inputManager;

	}

	onChannelOpen(channel: IOChannelWrapper) {
		const { dispatch } = this.props;

		channel.onInput((data) => {
			this.inputManager.write(data);
		});
		this.channel = channel;
	}

	onSend() {
		const { path } = this.state;
		const { dispatch } = this.props;
		//dispatch(Tail.dispatchActions().fetchFile(channel, "/private/var/log/sssh_server/info"));
		dispatch(Tail.dispatchActions().fetchFile(this.channel, path));
	}

	componentDidMount() {
		const { dispatch } = this.props;
		dispatch(Tail.dispatchActions().openCommandChannel((c) => this.onChannelOpen(c)));
	}

	sizeChange({ width, height }) {
		this.setState({ height });
	}


	render() {
		const { height } = this.state;
		const { CIconButton, Layout2, Input, InputManager, CommandLine } = Components;

		return (
			<div style={{
				height: '100%'
			}}>

				{/* We need the resizer to fit the terminal to the new size */}
				<ResizeObserver onResize={(rect) => {
					this.sizeChange({ width: rect.width, height: rect.height });
				}}> </ResizeObserver>

				<div style={{
					height: height - 27
				}}>
					<CommandLine getInputManager={(im) => this.onInputManager(im)}/>
				</div>

				<Layout2 side={"width"} style={{
					height: 27
				}}>

					<Input style={{
						height: '100%',
						width: '100%'
					}} name={'path'} type={'text'} onChange={(obj) => this.setState(obj)}/>
					<CIconButton size={30} type={'send'} onClick={() => this.onSend()}/>
				</Layout2>
			</div>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(TailComponent);
