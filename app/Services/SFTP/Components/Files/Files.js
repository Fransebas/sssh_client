import React, { Component, useState } from 'react';
import { connect } from 'react-redux';
import FlatFile from '../flatFile/FlatFile';
import SFTP from '../../index';
import Icon from '@material-ui/core/Icon';

import { Theme } from '../../../../Themes/Themes';
import Modal from '../../../../components/BuildingBlocks/Modal/Modal';

import { textEditorActions } from '../../../TextEditor/textEditor.actions';
import { CIconButton } from '../../../../components/BuildingBlocks/GUI/IconButton';
import FileUploader from '../FileSelector/FileUploader';
import FileDownloader from '../FileSelector/FileDownloader';
import { Loading } from '../../../../components/BuildingBlocks/GUI/Loading';
import KeyboardEventHandler from 'react-keyboard-event-handler';
import { Layout2 } from '../../../../components/BuildingBlocks/GUI/Layouts/Layout2';
import { Scroller } from '../../../../components/BuildingBlocks/GUI/Scroller';


function FileModal({ Component, getSetShow, show, remotePath, onAccept, onCancel }) {
	return (
		<Modal show={show} onClose={onCancel}>
			<div style={{
				margin: '100px',
				height: '40%'
			}}>
				<Component onCancel={onCancel} remotePath={remotePath} onAccept={onAccept}/>
			</div>
		</Modal>
	);

}

const parentDiv = {
	height: '100%',
	backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color
};

const inlineStyles = {

	height: '100%',
	//overflowY: 'scroll',
	overflowX: 'hidden'
};

const buttonStyle = {
	backgroundColor: '#646464',
	border: 'none',
	float: 'left'
};

const buttonDivStyle = {
	height: '100%',
	width: 'Auto',
	overflow: 'auto',
	borderBottom: '1px solid ' + Theme.detailsColor
};

class Files extends Component {

	constructor(props) {
		super(props);
		this.state = {
			showDownloadModal: false,
			showUploaderModal: false,
			localPath: '',
			remotePath: '',
			percentage: 0,
			selectedFile: -1,
			showHidden: false,
			isSync: true // is the component sync with the main terminal directory?
		};
	}

	shouldComponentUpdate(nextProps, nextState) {
		const { dispatch } = this.props;
		if (nextProps.pwd !== this.props.pwd && this.state.isSync) {
			dispatch(SFTP.dispatchActions().getRawFiles(nextProps.pwd));
			//dispatch(SFTP.dispatchActions().getFiles(nextProps.pwd));
		} else if (this.state.isSync === false && nextState.isSync && this.state.rootFile !== this.props.pwd) {
			dispatch(SFTP.dispatchActions().getRawFiles(nextProps.pwd));
			//dispatch(SFTP.dispatchActions().getFiles(this.props.pwd));
		}
		return true;
	}

	componentDidMount() {
		const { dispatch, pwd } = this.props;

		if (pwd) {
			console.log('yea?12234232');
			dispatch(SFTP.dispatchActions().getRawFiles(pwd));
			//dispatch(SFTP.dispatchActions().getFiles(pwd));
		}
	}

	onBackClick() {
		const { dispatch, prevRoot } = this.props;
		//dispatch(filesActions.getFiles(rootFile.getPrevFile()));
		dispatch(SFTP.dispatchActions().getPrevRoot(prevRoot));
		this.setState({ isSync: false });
	}

	onNextClick() {
		const { dispatch, nextRoot } = this.props;
		dispatch(SFTP.dispatchActions().getNextRoot(nextRoot));
		this.setState({ isSync: false });
	}

	onOpen(path: string) {
		const { dispatch } = this.props;
		dispatch(textEditorActions.open(path));
	}

	onLocalFileChange(localPath) {
		console.log('change of localPath', localPath);
		this.setState({ localPath });
	}

	// onModalAccept() {
	// 	const { dispatch } = this.props;
	// 	const { localPath, remotePath } = this.state;
	//
	// 	dispatch(SFTP.dispatchActions().scpDownload(remotePath, localPath, (percentage => this.setState({ percentage }))));
	// }

	onUpload() {
		this.setState({ showUploaderModal: true });
	}

	onSync() {
		const { isSync } = this.state;
		this.setState({ isSync: !isSync });
	}

	onRefresh() {
		const { dispatch } = this.props;

		console.log('yea?888888');
		dispatch(SFTP.dispatchActions().getRawFiles(this.props.pwd));
		//dispatch(SFTP.dispatchActions().getFiles(this.props.pwd));
	}

	onShowing() {
		const { showHidden } = this.state;
		this.setState({ showHidden: !showHidden });
	}

	onDownloadClick(remotePath) {
		this.setState({
			remotePath,
			showDownloadModal: true
		});
	}

	onFileClick(i) {
		const { selectedFile } = this.state;
		if (i === selectedFile)
			this.setState({ selectedFile: -1 });
		else
			this.setState({ selectedFile: i });
	}

	onKeyPress(key) {
		const { selectedFile } = this.state;
		const { files } = this.props;

		switch (key) {
			case 'ArrowUp':
				this.setState({ selectedFile: (selectedFile <= 0 ? 0 : selectedFile - 1) });
				break;
			case 'ArrowDown':
				this.setState({ selectedFile: (selectedFile >= files.length - 1 ? files.length - 1 : selectedFile + 1) });
				break;
			// case "Enter":
			// 	this.setState({selectedFile : (selectedFile>=files.length-1 ? files.length-1 : selectedFile+1)});
			// 	break;
			default:
				break;
		}
	}


	render() {
		const { rootFile, files, pwd, loadingState } = this.props;
		const {
			isSync, showModal, remotePath, percentage,
			showDownloadModal, showUploaderModal, selectedFile,
			showHidden
		} = this.state;

		if (loadingState.loading) {
			return (<Loading/>);
		}

		var filesDOM = [];
		files.forEach((file, i) => {
			if (!showHidden && file.name.charAt(0) === '.')
				return;
			console.log('565656 FILE ', file);
			filesDOM.push(<FlatFile key={file.fabsolutePath} file={file}
			                        onOpen={(path) => this.onOpen(path)}
			                        onDownload={(path) => {
				                        //console.log("path", path);
				                        this.onDownloadClick(path);
			                        }}
			                        tab={1}
			                        selected={selectedFile === i}
			                        onClick={() => this.onFileClick(i)}
			/>);
		});


		return (
			<div style={{
				height: '100%',
				width: '100%'
				//overflowX : "hidden"
			}}>
				<KeyboardEventHandler
					handleKeys={['up', 'down', 'a']}
					onKeyEvent={(key, e) => this.onKeyPress(key)}
				>
					<FileModal onCancel={() => this.setState({ showDownloadModal: false })} remotePath={remotePath}
					           Component={FileDownloader} show={showDownloadModal}/>
					<FileModal onCancel={() => this.setState({ showUploaderModal: false })} remotePath={rootFile}
					           Component={FileUploader} show={showUploaderModal}/>

					<Layout2 onKeyPress={(event) => {
						this.onKeyPress(event);
					}}>


						<div size={30} style={buttonDivStyle}>

							<button onClick={() => this.onBackClick()} style={buttonStyle}><Icon>arrow_left</Icon>
							</button>
							<button onClick={() => this.onNextClick()} style={buttonStyle}><Icon>arrow_right</Icon>
							</button>

							<CIconButton onClick={() => this.onUpload()} type={'upload'}> </CIconButton>
							<CIconButton onClick={() => this.onSync()} type={isSync ? 'sync' : 'unsync'}> </CIconButton>

							<CIconButton onClick={() => this.onShowing()}
							             type={showHidden ? 'showing' : 'hiding'}> </CIconButton>

							<CIconButton onClick={() => this.onRefresh()} type={'refresh'}> </CIconButton>
						</div>

						<Scroller>
							<div style={inlineStyles} onKeyPress={(event) => {
								this.onKeyPress(event);
							}}>
								<FlatFile file={
									{
										name: rootFile,
										isDirectory: true
									}
								}>

								</FlatFile>
								{filesDOM.length <= 0 ? <Loading/> : filesDOM}
							</div>
						</Scroller>

					</Layout2>
				</KeyboardEventHandler>
			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.files,
		...state.terminal
	};
}

export default connect(mapStateToProps)(Files);

Files.defaultProps = {
	rootFile: '/',
	files: []
};
