import React, { Component } from 'react';
import LocalFile from '../../Services/LocalFiles';
import { connect } from 'react-redux';
import { CButton } from '../BuildingBlocks/GUI/CButton/CButton';


function FileCreator(props) {

}

var inputStyle = {
	display: 'none'
};

export class FileSelector extends Component {

	inputRef : JSX.Element;

	constructor(props) {
		super(props);
		this.state = { filePath: '' };
	}

	onFileSelected(e) {
		const { dispatch } = this.props;
		console.log('e', e);
		dispatch(LocalFile.actions.onFileSelected('path lol'));
	}

	_onClick(){
		this.inputRef.click();
	}

	render() {
		// htmlFor="file"
		const { children, onChange, isFolder = true } = this.props;
		return (
			<div>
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
