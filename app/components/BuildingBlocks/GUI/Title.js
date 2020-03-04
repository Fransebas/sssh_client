import React from 'react';
import {Theme} from '../../../Themes/Themes';
import type { ComponentInterface } from '../../../Models/model.utils';

const style = {
  color : Theme.plugin.color,
  margin : "0",
  padding : "5px"
};


export function Title({children, ...props} : ComponentInterface) {
  return (
    <h3 style={style} {...props}>
      {children}
    </h3>
  );
}


