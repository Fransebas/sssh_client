import React, { Component } from 'react';
import { connect } from 'react-redux';
import './modal.css';
import { Theme } from '../../../Themes/Themes';
import ModalM from '@material-ui/core/Modal';

const modalContentStyle = {
	backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color
};


/*
In this Modal is the responsibility of the parent to update the 'showServerCreation' prop
I don't know it this is the best approach but modal exposes all the event necessary
* */
class Modal extends Component {

	constructor(props) {
		super(props);
		this.state = { show: false };
	}

	close() {
		this.setState({ showServerCreation: false });
	}

	open() {
		this.setState({ showServerCreation: true });
	}

	render() {
		const { children, onClose, show, style } = this.props;
		var display = show ? 'block' : 'none';

		if (!show)
			return null;

		return (
			<ModalM
				// aria-labelledby="simple-modal-title"
				// aria-describedby="simple-modal-description"
				open={show}
				onClose={() => onClose && onClose()}
			>
				<>
					{children}
				</>
			</ModalM>
		);

		return (
			<div id="myModal" className="modal"
			     style={{ display }}
			     onClick={() => {
				     onClose && onClose();
			     }}>

				<div className="modal-content"
				     style={{ ...style, ...modalContentStyle }}
				     onClick={(e) => {
					     e.stopPropagation();
				     }}>
					{children}

					{/*<CButton onClick={ ()=> {onClose && onClose()} }> {buttonText} </CButton>*/}
				</div>

			</div>
		);
	}
}

function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(Modal);
