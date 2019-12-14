import React, { Component } from 'react';
import { Theme } from '../../Themes/Themes';

import ArrowBack from '@material-ui/icons/ArrowBack';
import ApplicationSettings from '@material-ui/icons/SettingsApplications';
import IconButton from '@material-ui/core/IconButton/IconButton';
import { ButtonModal } from '../Modal/modal-variants';
import ServerConfig from '../ServerConfig/ServerConfig';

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

  constructor(props) {
    super(props);
    this.state = {
      showConfigModal : false
    }
  }

  showConfig(){
    this.setState({ showConfigModal : true })
  }

  hideConfig(){
    this.setState({ showConfigModal : false })
  }

  render(){
    const { showConfigModal } = this.state;

    console.log("showConfigModal",showConfigModal);

    return (
      <div style={divStyle}>
          <ButtonModal show={showConfigModal} onCancel={() => this.hideConfig()}>
            <ServerConfig> </ServerConfig>
          </ButtonModal>
        <div className="item">

          <IconButton>
            <ArrowBack htmlColor={Theme.plugin.color} > </ArrowBack>
          </IconButton>

        </div>

        <div className="item"> B </div>

        <div className="item">
          <IconButton onClick={() => this.showConfig()}>
            <ApplicationSettings htmlColor={Theme.plugin.color} > </ApplicationSettings>
          </IconButton>
        </div>
      </div>
    );
  }
}
