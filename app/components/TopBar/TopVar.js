import React, { Component } from 'react';
import { Theme } from '../../Themes/Themes';

import ArrowBack from '@material-ui/icons/ArrowBack';
import IconButton from '@material-ui/core/IconButton/IconButton';

var divStyle = {
  height : "30px",
  width : "100%",
  display: 'flex',
  justifyContent: 'space-between',
  color : Theme.plugin.color,
  backgroundColor : Theme.plugin.backgroundColor,
  alignItems: 'center'
};

var topItem = {

};

export class TopBar extends Component{

  render(){
    return (
      <div style={divStyle}>
        <div className="item">

          <IconButton>
            <ArrowBack htmlColor={Theme.plugin.color} > </ArrowBack>
          </IconButton>

        </div>

        <div className="item"> B </div>

        <div className="item"> C </div>
      </div>
    );
  }
}
