import React, { Component } from 'react';
import 'react-perfect-scrollbar/dist/css/styles.css';
import PerfectScrollbar from 'react-perfect-scrollbar';

export class Scroller extends React.Component<> {


	render(){
		const {children} = this.props;
		return (
			<PerfectScrollbar>
				{children}
			</PerfectScrollbar>
		);
	}
}
