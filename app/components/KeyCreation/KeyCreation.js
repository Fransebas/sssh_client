import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Input } from '../BuildingBlocks/GUI/Input';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import { KeyStorage } from '../../NonReduxServices/KeyStorage/KeyStorage.service';
import { TextArea } from '../BuildingBlocks/GUI/TextArea';
import { HorizontalLayout, VerticalLayout } from '../BuildingBlocks/GUI/Layouts/Layouts';
import { ErrorText } from '../BuildingBlocks/GUI/ErrorText';
import { Title } from '../BuildingBlocks/GUI/Title';

class KeyCreation extends Component {

	ks = new KeyStorage();

	constructor(props) {
		super(props);
		this.state = {
			pubKey: '',
			errorText : "",
		};
	}

	componentWillMount() {
		const { name, privateKey } = this.props;
		this._updatePubKey(privateKey);
	}

	_updatePubKey(privKey) {
		this.ks.publicKeyFromPrivate(privKey).then(pubKey => {
			this.setState({ pubKey });
		}).catch( e => this.setState({errorText : "Invalid Private key"}));
	}

	onValueChange(val) {
		const { name, privateKey, passphrase, id, onChange } = this.props;
		this.setState({...val, errorText : ""});
		this._updatePubKey(val['privateKey']);
		onChange && onChange({ name, privateKey, passphrase, id, ...val });
	}

	render() {
		const { name, privateKey, passphrase, id, onChange, isEdit} = this.props;
		const { pubKey, errorText } = this.state;


		return (
			<VerticalLayout>
				<Title> { isEdit ? "Edit Key" : "Create Key" }  </Title>
				<Input name={'name'} type="text" value={name} onChange={(val) => this.onValueChange(val)}> Name </Input>
				<HorizontalLayout>
					<TextArea name={'privateKey'} type="textarea" value={privateKey}
					          onChange={(val) => this.onValueChange(val)} cols={50} rows={20}> Private Key </TextArea>

					<TextArea cols={50} rows={20} value={pubKey} editable={false}> Public Key </TextArea>
				</HorizontalLayout>
				<Input name={'passphrase'} type="text" value={passphrase}
				       onChange={(val) => this.onValueChange(val)}> Passphrase (if any) </Input>

				<ErrorText> {errorText}  </ErrorText>

			</VerticalLayout>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(KeyCreation);
