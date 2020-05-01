import React, { Children, Component, Dispatch } from 'react';
import { connect } from 'react-redux';
import type { DockerProps } from './DockerProps';

class DockerAdapter extends React.Component<DockerProps, any> {

	render(){
		const { DockerComponent, adapter } = this.props;
		
		return (
			<DockerComponent  {...adapter(config, getComponent, onConfigChange)} > </DockerComponent>
		)
	}
}
