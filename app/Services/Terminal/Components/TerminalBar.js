import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Layout2 } from '../../../components/BuildingBlocks/GUI/Layouts/Layout2';
import type { ComponentInterface } from '../../../Models/model.utils';
import { Subtitle } from '../../../components/BuildingBlocks/GUI/Subtitle';
import { Theme } from '../../../Themes/Themes';
import { CButton } from '../../../components/BuildingBlocks/GUI/CButton/CButton';
import { CIconButton } from '../../../components/BuildingBlocks/GUI/IconButton';
import { CopyToClipboard } from 'react-copy-to-clipboard';

interface TerminalBarProps extends ComponentInterface {
	pwd: string;
}

class TerminalBar extends React.Component<TerminalBarProps> {
	render() {
		const { pwd } = this.props;
		return (
			<Layout2 side={'width'} style={{
				backgroundColor: 'black',
				padding: '5',
				width: '100%',
				height: '100%',
				verticalAlign: 'middle',
				fontFamily : Theme.fontFamily
			}}>
				<CopyToClipboard size={25} text={pwd}>
					<CIconButton type={'copy'} />
				</CopyToClipboard>
				<Subtitle size={45}>cwd :</Subtitle>
				<div style={{
					width: '100%',
					height: '100%',
					display: "flex",
					alignItems: "center"
				}}>
					{pwd}
				</div>
			</Layout2>
		);
	}
}


function mapStateToProps(state) {
	return {
		...state.terminal
	};
}

export default connect(mapStateToProps)(TerminalBar);
