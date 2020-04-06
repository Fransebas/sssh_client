import React from 'react';
import { Theme } from '../../Themes/Themes';

import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';
import { Text } from '../BuildingBlocks/GUI/Text';
import { CIconButton } from '../BuildingBlocks/GUI/IconButton';

const commandDiv = {
	//backgroundColor: Theme.plugin.backgroundColor,
	color: Theme.plugin.color,
	padding: '5px',
	fontFamily: Theme.fontFamily,
	display: 'flex',
	justifyContent: 'space-between',
	alignItems: 'center'
};

const commandDivHover = {
	backgroundColor: '#646464',
	cursor: 'pointer'
};

const optinosStyle = {
	textAlign: 'center'
};

export class Command extends React.Component {


	constructor(props) {
		super(props);
		this.state = { hover: false };
	}

	mouseOver() {
		this.setState({ hover: true });
	}

	mouseOut() {
		this.setState({ hover: false });
	}

	render() {
		const {
			onClick,
			onInfoClick = () => console.log('onInfoClick'),
			onRunClick = () => console.log('onRunClick'),
			onSaveClick = () => console.log('onSaveClick'),
			showInfo = true,
			style = commandDiv, command, styleOnHover = commandDivHover
		} = this.props;
//onClick={() => onClick(command)}
		return (
			<SelectableItem>


				<React.Fragment>
					<Text> {command} </Text>
				</React.Fragment>

				<React.Fragment>
					<CIconButton type={'save'} onClick={() => onSaveClick(command)}/>
					<CIconButton type={'run'} onClick={() => onRunClick(command)}/>
					{showInfo ? <CIconButton type={'info'} onClick={() => onInfoClick(command)}/> : null}
				</React.Fragment>

			</SelectableItem>
		);
	}
}

//({command, onClick, style})
