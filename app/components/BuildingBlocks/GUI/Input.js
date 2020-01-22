import React from 'react';
import { Subtitle } from './Subtitle';
import TextField from '@material-ui/core/TextField';
import { Theme } from '../../../Themes/Themes';
import { ThemeProvider } from '@material-ui/styles';
import { createMuiTheme, makeStyles, createStyles } from '@material-ui/core/styles';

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

export function Input({ name, value, type, onChange, children, sep = ':', style}) {

	if (type === 'textarea') {
		return (
			<div style={divStyle}>
				<Subtitle>{children}{sep} </Subtitle>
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
	if (type === "text") {
		istyle = {
			...istyle,
			backgroundColor: "#363636",
			color : "#b4b4b4",
			borderStyle: "solid",
			borderWidth: "1px",
			borderColor:"#b4b4b4",
		}
	}

	return (
		<div style={divStyle}>
			<Subtitle style={inline}>{children}{sep} </Subtitle>
			<input style={istyle} type={type} value={value} onChange={(e) => {
				var val = {};
				val[name] = e.target.value;
				onChange(val);
			}}/>
		</div>
	);

}
