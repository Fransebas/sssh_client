import React, { Component } from 'react';
import { connect } from 'react-redux';
import FileSelector from '../../../LocalFiles/Components/FileSelector';
import { Title } from '../../../../components/BuildingBlocks/GUI/Title';
import { Input } from '../../../../components/BuildingBlocks/GUI/Input';
import { HorizontalLayout, VerticalLayout } from '../../../../components/BuildingBlocks/GUI/Layouts/Layouts';
import { Subtitle } from '../../../../components/BuildingBlocks/GUI/Subtitle';
import type { ComponentInterface } from '../../../../Models/model.utils';
import type { SessionModel } from '../../../../Models/Session';
import { LinearLoading } from '../../../../components/BuildingBlocks/GUI/Loading';
import { ErrorText } from '../../../../components/BuildingBlocks/GUI/ErrorText';
import { CButton } from '../../../../components/BuildingBlocks/GUI/CButton/CButton';
import SFTP from '../../index';
import { Theme } from '../../../../Themes/Themes';

interface FileCreatorProps extends ComponentInterface {

	// The path for the path in the server that we are going to store locally
	remotePath: string;

	onAccept?: () => void;
	onCancel : () => void;
}

interface FileCreatorState {

	// The folder where the file is going to be stored
	basePath: string;

	// the name of the file
	name: string;

	percentage: number;
}

export class FileDownloader extends React.Component<FileCreatorProps, FileCreatorState> {

	constructor(props) {
		super(props);
		this.state = {
			basePath: '',
			name: '',
			path: '',
			error: '',
			percentage: 0
		};
	}

	onLocationChange(e) {
		this.setState({ basePath: e, path: e });
	}

	onFileNameChange(e) {
		var name = e['path'];
		this.setState({ name, path: name });
	}

	componentWillMount() {
		const { remotePath } = this.props;

		console.log("remotePath",remotePath);
		console.log("this.props",this.props);

		// Suggest the same name as the remote file
		var aux: string[] = remotePath.split('/');
		var name = aux[aux.length - 1];
		this.setState({ name });
	}

	onDownload() {
		const { dispatch, remotePath } = this.props;
		const { path } = this.state;

		dispatch(SFTP.dispatchActions().scpDownload(remotePath, path, (percentage => this.setState({ percentage }))));
	}

	render() {
		const { remotePath, download_error, onCancel, onAccept } = this.props;
		const { path, percentage } = this.state;
		return (
			<VerticalLayout style={{
				backgroundColor: Theme.plugin.backgroundColor
			}}>
				<Title> Select the place to save the file </Title>

				<Subtitle> Remote file: {remotePath} </Subtitle>
				<Input style={{
					width: '70%'
				}} name={'path'} value={path} type="text" onChange={(e) => this.onFileNameChange(e)}>
					File name
				</Input>

				<FileSelector onChange={(e) => this.onLocationChange(e)} isFolder={true}>
					Select a file
				</FileSelector>

				{percentage & percentage > 0.01 ? <LinearLoading percentage={percentage}> </LinearLoading> : <></>}
				<ErrorText> {download_error} </ErrorText>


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
						this.onDownload();
						onAccept && onAccept();
					}}> Download </CButton>
				</div>

			</VerticalLayout>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state.files
	};
}

export default connect(mapStateToProps)(FileDownloader);

