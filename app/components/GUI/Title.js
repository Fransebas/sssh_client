import React from 'react';
import {Theme} from '../../Themes/Themes';

const style = {
  color : Theme.plugin.color,
  margin : "0",
  padding : "5px"
};


export function Title({children}) {
  return (
    <h3 style={style}>
      {children}
    </h3>
  );
}


