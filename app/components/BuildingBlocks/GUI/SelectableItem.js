import React, { Component } from 'react';
import { Theme } from '../../../Themes/Themes';
import { ClickableDiv } from './ClickableDiv';
import type { SessionProps } from '../Session/Session';
import type { ComponentInterface } from '../../../Models/model.utils';
import type { SessionModel } from '../../../Models/Session';

const divStyle = {
  //height: "25px",
  overflowX: 'hidden',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
  // height : "30px"
};

const textDiv = {
  overflowX: 'hidden',
  fontSize: Theme.plugin.size,
  flexShrink: 1,
  display: 'inline-flex',
  paddingLeft: '5px'
};

const buttonItem = {
  flexShrink: 0
};

interface SelectableItemProps extends ComponentInterface {
	onDoubleClick?: (e?:any) => void;
	onClick?: (id : string) => void;
}


export class SelectableItem extends React.Component<SelectableItemProps, any> {

  render() {
    const { children, onDoubleClick, onClick, style} = this.props;

    return (
      <ClickableDiv style={{ ...divStyle, ...style }}
           onClick={onClick}
           onDoubleClick={onDoubleClick}
      >

        <div className="item" style={textDiv}>
          {children[0]}
        </div>

        <div className="item" style={buttonItem}>
          {children[1]}
        </div>

      </ClickableDiv>
    );
  }
}


