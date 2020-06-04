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
import CloudUpload from '@material-ui/icons/CloudUpload';
import Menu from '@material-ui/icons/Menu';
import Search from '@material-ui/icons/Search';
import SaveAlt from '@material-ui/icons/SaveAlt';
import Input from '@material-ui/icons/Input';
import Info from '@material-ui/icons/Info';
import Sync from '@material-ui/icons/Sync';
import UnSync from '@material-ui/icons/SyncDisabled';
import Visibility from '@material-ui/icons/Visibility';
import VisibilityOff from '@material-ui/icons/VisibilityOff';
import Refresh from '@material-ui/icons/Refresh';
import Send from '@material-ui/icons/Send';
import LibraryAdd from '@material-ui/icons/LibraryAdd';
import Settings from '@material-ui/icons/Settings';

import IconButton from '@material-ui/core/IconButton/IconButton';

/**
The purpose of this class is to abstract the buttons to make it easier to change
the icons or something else in the future
***/
export function CIconButton({ type, onClick, style, buttonPadding }) {
	var Component;

	switch (type) {
		case 'download':
			Component = CloudDownload;
			break;
		case 'upload':
			Component = CloudUpload;
			break;
		case 'copy':
			Component = FileCopy;
			break;
		case 'edit':
			Component = Edit;
			break;
		case 'clear':
			Component = Clear;
			break;
		case 'block':
			Component = Block;
			break;
		case 'check':
			Component = Check;
			break;
		case 'arrowright':
			Component = KeyboardArrowRight;
			break;
		case 'arrowleft':
			Component = KeyboardArrowLeft;
			break;
		case 'back':
			Component = ArrowBack;
			break;
		case 'delete':
			Component = Delete;
			break;
		case 'open':
			Component = OpenInNew;
			break;
		case 'add':
			Component = Add;
			break;
		case 'see':
			Component = See;
			break;
		case 'menu':
			Component = Menu;
			break;
		case 'search':
			Component = Search;
			break;
		case 'save':
			Component = SaveAlt;
			break;
		case 'run':
			Component = Input;
			break;
		case 'info':
			Component = Info;
			break;
		case 'sync':
			Component = Sync;
			break;
		case 'unsync':
			Component = UnSync;
			break;
		case 'showing':
			Component = Visibility;
			break;
		case 'hiding':
			Component = VisibilityOff;
			break;
		case 'refresh':
			Component = Refresh;
			break;
		case 'send':
			Component = Send;
			break;
		case 'library_add':
			Component = LibraryAdd;
			break;
		case 'settings':
			Component = Settings;
			break;
		default:
			return (<>******** No button type selected **********</>);
	}

	return (
		<IconButton aria-label="input" size="small" onClick={(e) => {
			e.stopPropagation();
			onClick && onClick();
		}}  style={{
			padding : buttonPadding ? buttonPadding : null
		}}>
			<Component style={style} htmlColor={Theme.plugin.color} fontSize="small"/>
		</IconButton>
	);
}
