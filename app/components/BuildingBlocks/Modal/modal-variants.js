import { CButton } from '../GUI/CButton/CButton';
import Modal from './Modal';
import React from 'react';
import { Theme } from '../../../Themes/Themes';
import { Layout2 } from '../GUI/Layouts/Layout2';

export function ButtonModal(props) {
	var { children, show, buttonText, onCancel, onAccept, style } = props;
	return (
		<Modal {...props} onClose={onCancel}>
			<div style={{
				...style,
				margin: '100px',
				backgroundColor: Theme.plugin.backgroundColor,
				padding: '10px',
			}}>
				<div style={{
					height: '90%'
				}}>
					{children}
				</div>
				<div style={{
					height: '10%',
					display: 'flex',
					justifyContent: 'flex-end',
					alignItems: "center"
				}}>

					<CButton onClick={() => {
						onCancel && onCancel();
					}}> Cancel </CButton>
					<CButton onClick={() => {
						onAccept && onAccept();
					}}> {buttonText ? buttonText : 'Accept'}</CButton>
				</div>
			</div>
		</Modal>
	);
}
