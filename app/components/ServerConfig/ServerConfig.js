import React, { Component } from 'react';
import { connect } from 'react-redux';

import { Container, Section, Bar } from 'react-simple-resizer';
import { Subtitle } from '../BuildingBlocks/GUI/Subtitle';
import ChevronRight from '@material-ui/core/SvgIcon/SvgIcon';
import { Theme } from '../../Themes/Themes';
import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';
import { Title } from '../BuildingBlocks/GUI/Title';
import GlobalVariables from '../../Services/GlobalVariables/components/GlobalVariables';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';
import ProcessStatusC from '../../Services/ProcessStatus/Components/ProcessStatus.component';

const barStyle = {
	background: Theme.detailsColor,
	cursor: 'col-resize'
};

const styleFull = {
	height: '100%',
	width: '100%'
};

export class ServerConfig extends Component {

	constructor(props) {
		super(props);
		this.state = {
			type: 'global_variables'
		};
	}

	onGlobalClicks() {
		this.setState({type:"global_variables"})
	}

	OnProcessStatusClick() {
		this.setState({type:"process_status"})
	}


	render() {
		const {} = this.props;
		const { type } = this.state;

		var sectionDom = <GlobalVariables> </GlobalVariables>;
		if (type === 'global_variables') {
			sectionDom = <GlobalVariables> </GlobalVariables>;
		}

		if (type === 'process_status') {
			sectionDom = <ProcessStatusC> </ProcessStatusC>;
		}

		return (
			<div style={{
				height: '100%',
				overflow: 'hidden'
			}}>
				<Title> Configuration </Title>
				<Container style={{
					height: '80%',
					borderStyle: 'solid',
					borderWidth: '1px 1px 1px 1px',
					barderColor: '#d0d0d0'
				}}>
					<Section defaultSize={200}>
						<SelectableItem onClick={() => this.onGlobalClicks()}>
							<Subtitle> Global Variables </Subtitle>
							<CIconButton type={"arrowright"}/>
						</SelectableItem>

						<SelectableItem onClick={() => this.OnProcessStatusClick()}>
							<Subtitle> Process Status </Subtitle>
							<CIconButton type={"arrowright"}/>
						</SelectableItem>
					</Section>

					<Bar size={3} style={barStyle}/>

					<Section>
						{sectionDom}
					</Section>
				</Container>
			</div>
		);
	}

}


function mapStateToProps(state) {
	return {
		...state
	};
}

export default connect(mapStateToProps)(ServerConfig);
