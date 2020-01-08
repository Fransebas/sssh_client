import { CButton } from '../CButton/CButton';
import Modal from './Modal';
import React from 'react';

export function ButtonModal(props) {
	var { children, show, buttonText, onCancel, onAccept } = props;
	return (
		<Modal {...props} onClose={onCancel}>

			<div style={{
				padding: '10px',
				height: '90%'
			}}>
				{children}
			</div>
			<div style={{
				height: '10%',
				display: 'flex',
				justifyContent: 'flex-end'
			}}>

				<CButton onClick={() => {
					onCancel && onCancel();
				}}> Cancel </CButton>
				<CButton onClick={() => {
					onAccept && onAccept();
				}}> {buttonText ? buttonText : 'Accept'}</CButton>
			</div>

		</Modal>
	);
}
