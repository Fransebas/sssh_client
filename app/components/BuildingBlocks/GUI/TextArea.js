import React from 'react';
import { Subtitle } from './Subtitle';
import TextField from '@material-ui/core/TextField';
import { Theme } from '../../../Themes/Themes';
import { ThemeProvider } from '@material-ui/styles';
import { createMuiTheme, makeStyles, createStyles } from '@material-ui/core/styles';
import type { ComponentInterface, DispatchableComponentInterface } from '../../../Models/model.utils';
import { VerticalLayout } from './Layouts/Layouts';

const inline = {
	display: 'inline'
};

const divStyle = {
	padding: '10px',
	display: 'flex',
	alignItems: 'center'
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

var textAreaStyle = {
	backgroundColor: '#363636',
	color: '#b4b4b4',
	borderStyle: 'solid',
	borderWidth: '1px',
	borderColor: '#b4b4b4'
};

export interface InputProps extends ComponentInterface {
	name: string;
	value?: any; // Starting value
	onChange: (val: any) => void;
	editable : boolean;
	cols: number;
	rows:number;
	children : JSX.Element;
	// children is the label
}

export function TextArea({ name, value, onChange, children, style, editable = true, cols, rows }: InputProps) {

	var istyle = {
		...textAreaStyle,
		...style
	};

	var aux = {};

	if (!editable)
		aux["readonly"] = true;

	return (
		<VerticalLayout>
			<Subtitle style={inline}>{children} </Subtitle>
			<textarea {...aux} rows={rows} cols={cols} style={istyle} value={value} onChange={(e) => {
				var val = {};
				val[name] = e.target.value;
				onChange && onChange(val);
			}}>
            </textarea>
		</VerticalLayout>
	);

}
