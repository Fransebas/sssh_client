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


const childStyle = {
	paddingLeft: '10px'

};

interface FlatFileProps extends DispatchableComponentInterface {
	file : FileModel;
	onDownload : (file : FileModel) => void;
	onOpen : (file : FileModel) => void;
	tab : number; // How deep is this file in the current hirachy or how much tab to put on the left
	selected : boolean;
	onClick : (file : FileModel) => void;
}

class FlatFile extends Component<  FlatFileProps,any> {

	fileSelected() {
		const { dispatch, file, selected, onClick } = this.props;
		if (selected) {
			dispatch(Files.dispatchActions().getFiles(file.absolutePath));
			onClick && onClick(file);
		}
		else
			onClick && onClick(file);
	}

	onMouseOver() {

	}

	render() {
		const { file, onDownload, onOpen, tab = 0, selected = false } = this.props;
		return (
			<ClickableDiv style={{
				height: '28px'
			}} onClick={() => this.fileSelected()} selected={selected}>
				<HorizontalLayout style={{
					height: '28px'
				}}>
					<HorizontalLayout style={{
						overflowX:"hidden"
					}}>
						<div style={{
							width: tab * 10 + 'px'
						}}> </div>
						<span>{file.isDirectory ? <Icon> folder </Icon> : null} </span>
						<Text> {file.name} </Text>
					</HorizontalLayout>

					<HorizontalLayout>
						<CIconButton type="open" onClick={() => {
							onOpen && onOpen(file.absolutePath);
						}}>
						</CIconButton>

						<CIconButton type="download" onClick={() => {
							onDownload && onDownload(file.absolutePath);
						}}>
						</CIconButton>

						<CopyToClipboard text={file.absolutePath}>
							<CIconButton type="copy" onClick={() => {
								onDownload && onDownload(file.absolutePath);
							}}>
							</CIconButton>
						</CopyToClipboard>

					</HorizontalLayout>
				</HorizontalLayout>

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
