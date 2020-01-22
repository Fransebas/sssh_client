import React from 'react';
import { Theme } from '../../../../Themes/Themes';
import Button from '@material-ui/core/Button';
import { makeStyles } from '@material-ui/core/styles';

const buttonStyle = {
  color : Theme.plugin.color,
  backgroundColor : "transparent"
};

const useStyles = makeStyles(theme => ({
  button: {
    margin: theme.spacing(1),
  },
  input: {
    display: 'none',
  },
}));

export function CButton({ children, onClick }) {
  const classes = useStyles();
  return (
    <Button className={classes.button} style={buttonStyle} onClick={(e) =>{
      e.stopPropagation();
      if (onClick)
      onClick();
    }} > {children} </Button>
  );
}
