import React, { Component } from 'react';
import LocalFile from '../index';
import { connect } from 'react-redux';
import { CButton } from '../../../components/BuildingBlocks/GUI/CButton/CButton';
import type { ComponentInterface } from '../../../Models/model.utils';


function FileCreator(props) {

}

var inputStyle = {
	display: 'none'
};

interface FileSelectorProps extends ComponentInterface{
	// Return the file path when selected
	onChange : (s : string) => void;

	// If the user can select folders of only files
	isFolder?: boolean;

	// returns the function that triggers the click
	activate?: ( f : () => void ) => void;

	// whatever you want the button or a hidden file selector
	visible?: boolean;
}

export class FileSelector extends Component<FileSelectorProps, any> {

	inputRef : JSX.Element;

	constructor(props) {
		super(props);
		this.state = { filePath: '' };
	}

	onFileSelected(e) {
		const { dispatch } = this.props;
		console.log('e', e);
		dispatch(LocalFile.dispatchActions().onFileSelected('path lol'));
	}

	_onClick(){
		this.inputRef.click();
	}

	componentDidMount(){
		const {  activate } = this.props;
		activate && activate(() => this._onClick());
	}

	render() {
		// htmlFor="file"
		const { children, onChange, isFolder = true, visible = true } = this.props;

		var divStyle = {};
		if (!visible){
			divStyle ={
				display: 'none',
			}
		}
		return (
			<div style={divStyle}>
				<CButton onClick={() => this._onClick()}> {children} </CButton>
				{/*webkitdirectory="true"*/}
				<input ref={(ref) => this.inputRef = ref} webkitdirectory={isFolder ? "true" : null} id={'file'} style={inputStyle}  type="file" name="myFile"
				       onInput={(e) => onChange(e.target.files[0].path)}/>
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
