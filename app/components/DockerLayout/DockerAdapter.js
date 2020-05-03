import React, { Children, Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DockerProps } from './DockerProps';


export class DockerAdapter extends React.Component<DockerProps, any> {

	render(){
		const { DockerComponent, adapter, config, getComponent, onConfigChange } = this.props;

		var r = {...adapter(this.props)};

		return (
			<DockerComponent  {...r} > </DockerComponent>
		)
	}
}
