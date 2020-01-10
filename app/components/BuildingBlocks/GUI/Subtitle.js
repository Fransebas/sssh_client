
import React from 'react';
import { Theme } from '../../../Themes/Themes';

const pstyle = {
  color : Theme.plugin.color,
  margin : "0",
  padding : "5px",
  fontSize : "14px",
  fontWeight: "bold"
};

export function Subtitle({ children, style }) {
  return (
    <p style={{...pstyle, ...style}}>
      {children}
    </p>
  );
}
