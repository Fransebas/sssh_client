import React, { Component } from 'react';
import { connect } from 'react-redux';
import Files from '../../index';
import Icon from '@material-ui/core/Icon';
import './FlatFile.css';


import { CopyToClipboard } from 'react-copy-to-clipboard';
import { Text } from '../../../../components/BuildingBlocks/GUI/Text';
import { CIconButton } from '../../../../components/BuildingBlocks/GUI/IconButton';
import { HorizontalLayout, VerticalLayout } from '../../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { ClickableDiv } from '../../../../components/BuildingBlocks/GUI/ClickableDiv';
import { FileModel } from '../../../../Models/FileModel';
import type { DispatchableComponentInterface } from '../../../../Models/model.utils';
import { Layout2 } from '../../../../components/BuildingBlocks/GUI/Layouts/Layout2';
import { Theme } from '../../../../Themes/Themes';


const childStyle = {
	paddingLeft: '10px'

};

interface FlatFileProps extends DispatchableComponentInterface {
	file: FileModel;
	onDownload: (file: FileModel) => void;
	onOpen: (file: FileModel) => void;
	tab: number; // How deep is this file in the current hirachy or how much tab to put on the left
	selected: boolean;
	onClick: (file: FileModel) => void;
}

class FlatFile extends Component<FlatFileProps, any> {

	fileSelected() {
		const { dispatch, file, selected, onClick } = this.props;
		if (selected) {
			dispatch(Files.dispatchActions().getFiles(file.absolutePath));
			onClick && onClick(file);
		}
		else
			onClick && onClick(file);
	}

	componentDidMount(){
		const { dispatch, file, selected, onClick } = this.props;
		console.log("file?", file);
		if (file.isRaw){
			dispatch(Files.dispatchActions().getFileInfo(file.fabsolutePath));
		}
	}

	onMouseOver() {

	}

	render() {
		const { file, onDownload, onOpen, tab = 0, selected = false } = this.props;

		if (file.isRaw){
			file.isDirectory = false;

		}

		return (
			<ClickableDiv style={{
				height: '28px'
			}} onClick={() => this.fileSelected()} selected={selected}>

				<Layout2 side={'width'}>

					<div size={10}/>
					<span size={30}>{file.isDirectory ? <Icon> folder </Icon> : null} </span>
					<div style={{
						...Theme.textStyle,
						width: '100%',
						height: '100%',
						padding : "5",
						overflowX: 'hidden',
						whiteSpace: "nowrap"
					}}>
						{file.name}
					</div>


					<CIconButton size={25} type="open" onClick={() => {
						onOpen && onOpen(file.fabsolutePath);
					}}>
					</CIconButton>

					<CIconButton size={25} type="download" onClick={() => {
						onDownload && onDownload(file.fabsolutePath);
					}}>
					</CIconButton>

					<CopyToClipboard size={25} text={file.fabsolutePath}>
						<CIconButton type="copy">
						</CIconButton>
					</CopyToClipboard>

				</Layout2>

			</ClickableDiv>
		);
	}
}

File.propTypes = {
	file: {
		name: '/'
	}
};

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(FlatFile);
