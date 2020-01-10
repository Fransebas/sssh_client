import React from 'react';
import { Theme } from '../../Themes/Themes';

import Icon from '@material-ui/core/Icon';
import IconButton from '@material-ui/core/IconButton';
import Fab from '@material-ui/core/Fab';
import { makeStyles } from '@material-ui/core/styles';
import InfoIcon from '@material-ui/icons/Info';
import InputIcon from '@material-ui/icons/Input';
import { SelectableItem } from '../BuildingBlocks/GUI/SelectableItem';
import { Text } from '../BuildingBlocks/GUI/Text';

const commandDiv = {
  //backgroundColor: Theme.plugin.backgroundColor,
  color: Theme.plugin.color,
  padding: '5px',
  fontFamily: Theme.fontFamily,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const commandDivHover = {
  backgroundColor: '#646464',
  cursor: 'pointer'
};

const optinosStyle = {
  textAlign: 'center'
};

export class Command extends React.Component {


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
    const { onClick, onInfoClick = () => console.log('onInfoClick'), onRunClick = () => console.log('onRunClick'), style = commandDiv, command, styleOnHover = commandDivHover } = this.props;
//onClick={() => onClick(command)}
    return (
      <SelectableItem>


        <React.Fragment>
          <Text> {command} </Text>
        </React.Fragment>

        <React.Fragment>
          <IconButton aria-label="input" size="small" onClick={() => onRunClick(command)}>
            <InputIcon htmlColor={Theme.plugin.color} fontSize="small"/>
          </IconButton>
          <IconButton aria-label="info" size="small" onClick={() => onInfoClick(command)}>
            <InfoIcon htmlColor={Theme.plugin.color} fontSize="small"/>
          </IconButton>
        </React.Fragment>

      </SelectableItem>
    );
  }
}

//({command, onClick, style})
