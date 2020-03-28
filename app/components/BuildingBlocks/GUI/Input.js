import React from 'react';
import { Subtitle } from './Subtitle';
import TextField from '@material-ui/core/TextField';
import { Theme } from '../../../Themes/Themes';
import { ThemeProvider } from '@material-ui/styles';
import { createMuiTheme, makeStyles, createStyles } from '@material-ui/core/styles';
import type { ComponentInterface, DispatchableComponentInterface } from '../../../Models/model.utils';

const inline = {
	display: 'inline'
};

const divStyle = {
	//padding: '10px',
	display: 'flex',
	alignItems: 'center',
	height:"100%"
};

const theme = createMuiTheme({
	palette: {
		primary: {
			main: Theme.plugin.color
		},
		secondary: {
			main: Theme.plugin.color
		}
	}
});

const useStyles = makeStyles((theme: Theme) =>
	createStyles({
		root: {
			'& > *': {
				margin: theme.spacing(1),
				width: 200
			}
		}
	})
);

export interface InputProps extends ComponentInterface {
	name: string;
	value?: any; // Starting value
	onChange: (val: any) => void;
	onKeyDown?: (key: string) => void;
	type: 'textarea' | 'text'; // and more hehe
	sep?: string; // separator between label and input
	textStyle?: any;
	// children is the label
}

export function Input({ name, value, type, onChange, children, sep = ':', style, onKeyDown, textStyle }: InputProps) {

	if (type === 'textarea') {
		return (
			<div style={divStyle}>
				{children ? <Subtitle>{children}{sep} </Subtitle> : null}
				<textarea value={value} onChange={(e) => {
					var val = {};
					val[name] = e.target.value;
					onChange(val);
				}}>
                </textarea>
			</div>
		);
	}

	var istyle = {
		...style,
		...inline
	};
	if (type === 'text' || type === 'password') {
		istyle = {
			...istyle,
			backgroundColor: '#363636',
			color: '#b4b4b4',
			borderStyle: 'solid',
			borderWidth: '1px',
			borderColor: '#b4b4b4'
		};
	}

	return (
		<div style={divStyle} onClick={(e) => e.stopPropagation()}>
			{children ? (<Subtitle style={{...inline, ...textStyle}}>{children}{sep} </Subtitle>) : null}
			<input style={istyle} type={type} value={value} onChange={(e) => {
				var val = {};
				val[name] = e.target.value;
				onChange(val);
			}}
			       onKeyDown={(event: React.KeyboardEvent<HTMLDivElement>) => onKeyDown && onKeyDown(event.key)}
			/>
		</div>
	);
}

export function IconText({}) {
	return (
		{ /*<Input _divStyle={} name={} onChange={} type={}/>*/ }
	);
}
