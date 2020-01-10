import React from 'react';
import { Subtitle } from './Subtitle';
import { Theme } from '../../../Themes/Themes';
import { CopyToClipboard } from 'react-copy-to-clipboard';

import CloudDownload from '@material-ui/icons/CloudDownload';
import FileCopy from '@material-ui/icons/FileCopy';
import Clear from '@material-ui/icons/Clear';
import Block from '@material-ui/icons/Block';
import Check from '@material-ui/icons/Check';
import Delete from '@material-ui/icons/Delete';
import Edit from '@material-ui/icons/Edit';
import ArrowBack from '@material-ui/icons/ArrowBack';
import Add from '@material-ui/icons/Add';
import See from '@material-ui/icons/RemoveRedEye';
import OpenInNew from '@material-ui/icons/OpenInNew';
import KeyboardArrowRight from '@material-ui/icons/KeyboardArrowRight';
import KeyboardArrowLeft from '@material-ui/icons/KeyboardArrowLeft';

import IconButton from '@material-ui/core/IconButton/IconButton';

const inline = {
	display: 'inline'
};

const divStyle = {
	padding: '10px'
};


/*
The purpose of this class is to abstract the buttons to make it easier to change
the icons or something else in the future
* */
export function CIconButton({ type, onClick }) {
	let icon = <>******** No button type selected **********</>;

	switch (type) {
		case 'download':
			icon = <CloudDownload htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'copy':
			icon = <FileCopy htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'edit':
			icon = <Edit htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'clear':
			icon = <Clear htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'block':
			icon = <Block htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'check':
			icon = <Check htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'arrowright':
			icon = <KeyboardArrowRight htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'arrowleft':
			icon = <KeyboardArrowLeft htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'back':
			icon = <ArrowBack htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'delete':
			icon = <Delete htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'open':
			icon = <OpenInNew htmlColor={Theme.plugin.color} fontSize="small"/>;
			break;
		case 'add':
			icon = <Add htmlColor={color} fontSize={fontSiz}/>;
			break;
		case 'see':
			icon = <See htmlColor={color} fontSize={fontSiz}/>;
			break;
		default:
			return (<>******** No button type selected **********</>);
	}

	return (
		<IconButton aria-label="input" size="small" onClick={(e) => {
			e.stopPropagation();
			onClick && onClick();
		}}>
			{icon}
		</IconButton>
	);
}
