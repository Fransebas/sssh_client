import { CButton } from '../CButton/CButton';
import Modal from './Modal';
import React from 'react';

export function ButtonModal(props) {
  var { children,show, buttonText, onCancel, onAccept } = props;
  return (
    <Modal {...props} onClose={onCancel} >

        <div style={{
          padding : "10px",
          height : "100%",
          maxHeight : "80%",
          overflow : "scroll"
        }}>
          {children}
        </div>
        <div style={{
          display: "flex",
          justifyContent: "flex-end"
        }}>

          <CButton onClick={() => {
            onCancel && onCancel();
          }}> Cancel </CButton>
          <CButton onClick={() => {
            onAccept && onAccept();
          }}> { buttonText ? buttonText : "Accept" }</CButton>
        </div>

    </Modal>
  );
}
