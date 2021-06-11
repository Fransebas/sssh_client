import React, { Component } from 'react';
import { connect } from 'react-redux';
import FileSelector from '../../../LocalFiles/Components/FileSelector';
import { Title } from '../../../../components/BuildingBlocks/GUI/Title';
import { Input } from '../../../../components/BuildingBlocks/GUI/Input';
import { HorizontalLayout, VerticalLayout } from '../../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import type { ComponentInterface } from '../../../../Models/model.utils';
import { LinearLoading } from '../../../../components/BuildingBlocks/GUI/Loading';
import { ErrorText } from '../../../../components/BuildingBlocks/GUI/ErrorText';
import { CButton } from '../../../../components/BuildingBlocks/GUI/CButton/CButton';
import { Theme } from '../../../../Themes/Themes';
import { filesActions } from '../../SFTP.actions';

interface FileUploaderProps extends ComponentInterface {

	// Suggestion for a place to save the file in the remote mahine
	remotePath: string;

	onAccept?: () => void;
	onCancel : () => void;
}

interface FileUploaderState {
	remotePath: string;
	localPath: string;
	percentage:number;
}

export class FileUploader extends React.Component<FileUploaderProps, FileUploaderState> {

	constructor(props) {
		super(props);
		this.state = {
			localPath: '',
			rootPath: '',
			percentage : 0
		};
	}


	onLocalFileChange(value) {
		const { localPath } = value;

		this.setState(value);
	}

	onRemoteFileChange(value) {
		const { remotePath } = value;
		this.setState(value);
	}

	onLocalFileSelected(localPath: string) {
		this.setState({ localPath });
	}

	componentWillMount() {
		const { remotePath } = this.props;
		this.setState({ remotePath });
	}

	onUpload(){
		const { remotePath, localPath } = this.state;
		const { dispatch } = this.props;
		dispatch(filesActions.dispatchActions().scpUpload(localPath, remotePath, (percentage => this.setState({ percentage }))));
	}

	render() {
		const { remotePath, localPath, percentage } = this.state;
		const { onCancel, onAccept } = this.props;
		return (
			<div style={{
				backgroundColor : Theme.plugin.backgroundColor,
				height : "100%"
			}}>
				<VerticalLayout>
					<Title> Select a path to upload the file </Title>

					<Input style={{
						width: '70%'
					}} name={'remotePath'} value={remotePath} type="text"
					       onChange={(e) => this.onRemoteFileChange(e)}> Remote Path </Input>

					<Input style={{
						width: '70%'
					}} name={'localPath'} value={localPath} type="text"
					       onChange={(e) => this.onLocalFileChange(e)}> Local Path </Input>
					<FileSelector onChange={(e) => this.onLocalFileSelected(e)} isFolder={false}>
						Select local file
					</FileSelector>

					{percentage & percentage > 0.01 ? <LinearLoading percentage={0}> </LinearLoading> : <></>}
					<ErrorText> </ErrorText>
					<div style={{
						height: '10%',
						display: 'flex',
						justifyContent: 'flex-end',
						alignItems: 'center'
					}}>

						<CButton onClick={() => {
							onCancel && onCancel();
						}}> Cancel </CButton>
						<CButton onClick={() => {
							this.onUpload();
							onAccept && onAccept();
						}}> Upload </CButton>
					</div>
				</VerticalLayout>
			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.files
	};
}

export default connect(mapStateToProps)(FileUploader);

