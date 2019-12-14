import React, { Component } from 'react';
import { Theme } from '../../Themes/Themes';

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

const commandDivHover = {
  backgroundColor: "#646464",
  cursor: "pointer"
};


export class SelectableItem extends Component {

  constructor(props) {
    super(props);
    this.state = { hover: false };
  }

  mouseOver() {
    this.setState({ hover: true });
  }

  mouseOut() {
    this.setState({ hover: false });
  }

  render() {
    const { children, onDoubleClick, onClick, style, styleOnHover = commandDivHover } = this.props;

    var hoverStyle = this.state.hover ? { ...styleOnHover, ...divStyle } : divStyle;

    return (
      <div style={{ ...divStyle, ...hoverStyle, ...style }}
           onMouseOver={() => this.mouseOver()}
           onMouseOut={() => this.mouseOut()}
           onClick={onClick}
           onDoubleClick={onDoubleClick}
      >

        <div className="item" style={textDiv}>
          {children[0]}
        </div>

        <div className="item" style={buttonItem}>
          {children[1]}
        </div>

      </div>
    );
  }
}


