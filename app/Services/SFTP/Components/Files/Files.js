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
	overflow: 'scroll',
	backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color
};

const inlineStyles = {

	height: '100%',
	overflow: 'scroll'
};

const buttonStyle = {
	backgroundColor: '#646464',
	border: 'none',
	float: 'left'
};

const buttonDivStyle = {
	//height:"50px",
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
			selectedFile: -1
		};
	}

	componentDidMount() {
		const { dispatch, rootFile } = this.props;
		dispatch(SFTP.dispatchActions().getFiles(rootFile));
	}

	onBackClick() {
		const { dispatch, prevRoot } = this.props;
		//dispatch(filesActions.getFiles(rootFile.getPrevFile()));
		dispatch(SFTP.dispatchActions().getPrevRoot(prevRoot));
	}

	onNextClick() {
		const { dispatch, nextRoot } = this.props;
		dispatch(SFTP.dispatchActions().getNextRoot(nextRoot));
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

		console.log('keydown');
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
		const { rootFile, files } = this.props;
		const { showModal, remotePath, percentage, showDownloadModal, showUploaderModal, selectedFile } = this.state;

		var filesDOM = [];
		files.forEach((file, i) => {
			filesDOM.push(<FlatFile key={file.absolutePath} file={file}
			                        onOpen={(path) => this.onOpen(path)}
			                        onDownload={(path) => {
				                        this.onDownloadClick(path);
			                        }}
			                        tab={1}
			                        selected={selectedFile === i}
			                        onClick={() => this.onFileClick(i)}
			> </FlatFile>);
		});


		return (
			<>
				<KeyboardEventHandler
					handleKeys={['up', 'down', 'a']}
					onKeyEvent={(key, e) => this.onKeyPress(key)}
				>
					<div style={parentDiv} onKeyPress={(event) => {
						this.onKeyPress(event);
					}}>

						<FileModal onCancel={() => this.setState({ showDownloadModal: false })} remotePath={remotePath}
						           Component={FileDownloader} show={showDownloadModal}/>
						<FileModal onCancel={() => this.setState({ showUploaderModal: false })} remotePath={rootFile}
						           Component={FileUploader} show={showUploaderModal}/>


						<div style={buttonDivStyle}>
							<button onClick={() => this.onBackClick()} style={buttonStyle}><Icon>arrow_left</Icon>
							</button>
							<button onClick={() => this.onNextClick()} style={buttonStyle}><Icon>arrow_right</Icon>
							</button>

							<CIconButton onClick={() => this.onUpload()} type={'upload'}> </CIconButton>
						</div>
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
					</div>
				</KeyboardEventHandler>
			</>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.files
	};
}

export default connect(mapStateToProps)(Files);

Files.defaultProps = {
	rootFile: '/',
	files: []
};
