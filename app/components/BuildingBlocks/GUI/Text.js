import React from 'react';
import { Theme } from '../../../Themes/Themes';

const style = {
  color : Theme.plugin.color,
  margin : "0",
  padding : "5px",
  fontSize : "14px",
  fontFamily : Theme.fontFamily
};

export function Text({ children }) {
  return (
    <span style={style}>
      { children }
    </span>
  );
}
