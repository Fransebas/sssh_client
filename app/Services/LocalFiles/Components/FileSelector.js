import React, { Component } from 'react';
import { connect } from 'react-redux';
import { CButton } from '../../../components/BuildingBlocks/GUI/CButton/CButton';
import type { ComponentInterface } from '../../../Models/model.utils';
import { localFilesActions } from '../LocalFiles.actions';


function FileCreator(props) {

}


//Adding an event listener to an html button which will send open-file-dialog to the main process
const ipc = require('electron').ipcRenderer;



var inputStyle = {
	//display: 'none'
};

interface FileSelectorProps extends ComponentInterface {
	// Return the file path when selected
	onChange: (s: string) => void;

	// If the user can select folders of only files
	isFolder?: boolean;

	// returns the function that triggers the click
	activate?: (f: () => void) => void;

	// whatever you want the button or a hidden file selector
	visible?: boolean;
}

export class FileSelector extends Component<FileSelectorProps, any> {

	inputRef: JSX.Element;

	constructor(props) {
		super(props);
		this.state = { filePath: '' };
	}

	onFileSelected(e) {
		const { dispatch } = this.props;
		console.log('e', e);
		dispatch(localFilesActions.dispatchActions().onFileSelected('path lol'));
	}

	_onClick() {
		const { onChange } = this.props;
		var id = makeid(20);
		ipc.send('open-file-dialog', id);
		//this.inputRef.click();
		//Getting back the information after selecting the file
		ipc.once('selected-file' + id, (event, files) => {
			console.log("files",files.filePaths);
			onChange(files.filePaths[0]);
		});
	}

	componentDidMount() {
		const { activate, onChange } = this.props;
		activate && activate(() => this._onClick());
	}

	render() {
		// htmlFor="file"
		const { children, onChange, isFolder = true, visible = true } = this.props;

		var divStyle = {};
		if (!visible) {
			divStyle = {
				display: 'none'
			};
		}
		return (
			<div style={divStyle}>
				<CButton onClick={() => this._onClick()}> {children} </CButton>
			</div>
		);
	}


}


function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(FileSelector);


function makeid(length) {
	var result           = '';
	var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	var charactersLength = characters.length;
	for ( var i = 0; i < length; i++ ) {
		result += characters.charAt(Math.floor(Math.random() * charactersLength));
	}
	return result;
}
