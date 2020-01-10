import React, { Component } from 'react';
import { connect } from 'react-redux';
import FlatFile from '../flatFile/FlatFile';
import SFTP from '../../Services/SFTP';
import Icon from '@material-ui/core/Icon';

import { Theme } from '../../Themes/Themes';
import Modal from '../BuildingBlocks/Modal/Modal';

import FileCreator from '../FileSelector/FileCreator';
import { ButtonModal } from '../BuildingBlocks/Modal/modal-variants';
import { textEditorActions } from '../../Services/TextEditor/textEditor.actions';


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
	overflow: 'auto'
};

class Files extends Component {

	constructor(props) {
		super(props);
		this.state = {
			showModal: false,
			localPath: '',
			remotePath: ''
		};
	}

	componentDidMount() {
		const { dispatch, rootFile } = this.props;
		dispatch(SFTP.actions.getFiles(rootFile));
	}

	onBackClick() {
		const { dispatch, prevRoot } = this.props;
		//dispatch(filesActions.getFiles(rootFile.getPrevFile()));
		dispatch(SFTP.actions.getPrevRoot(prevRoot));
	}

	onNextClick() {
		const { dispatch, nextRoot } = this.props;
		dispatch(SFTP.actions.getNextRoot(nextRoot));
	}

	onOpen(path : string) {
		const { dispatch } = this.props;
		dispatch(textEditorActions.open(path));
	}

	onLocalFileChange(localPath) {
		this.setState({ localPath });
	}

	onModalAccept() {
		const { dispatch } = this.props;
		const { localPath, remotePath } = this.state;


		dispatch(SFTP.actions.scpDownload(remotePath, localPath));
	}

	onDownloadClick(remotePath) {
		this.setState({
			remotePath,
			showModal: true
		});
	}


	render() {
		const { rootFile, files } = this.props;
		const { showModal } = this.state;

		var filesDOM = [];
		files.forEach(file => {
			filesDOM.push(<FlatFile key={file.absolutePath} file={file}
			                        onOpen={(path) => this.onOpen(path)}
			                        onDownload={(path) => {
				                        this.onDownloadClick(path);
			                        }}> </FlatFile>);
		});


		return (
			<div style={parentDiv}>
				<ButtonModal onAccept={() => this.onModalAccept()}
				             show={showModal}
				             onCancel={() => this.setState({ showModal: false })}>
					<FileCreator onChange={(path) => this.onLocalFileChange(path)}>

					</FileCreator>
				</ButtonModal>
				<div style={buttonDivStyle}>
					<button onClick={() => this.onBackClick()} style={buttonStyle}><Icon>arrow_left</Icon></button>
					<button onClick={() => this.onNextClick()} style={buttonStyle}><Icon>arrow_right</Icon></button>
				</div>
				<div style={inlineStyles}>
					<FlatFile file={
						{
							name: rootFile,
							isDirectory: true
						}
					}>
						{filesDOM}
					</FlatFile>
				</div>
			</div>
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
