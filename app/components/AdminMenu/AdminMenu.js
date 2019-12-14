import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Title } from '../GUI/Title';
import { SelectableItem } from '../GUI/SelectableItem';

import { Container, Section, Bar } from 'react-simple-resizer';
import Add from '@material-ui/icons/Add';
import { Theme } from '../../Themes/Themes';
import { Subtitle } from '../GUI/Subtitle';
import ChevronRight from '@material-ui/icons/ChevronRight';
import { ButtonModal } from '../Modal/modal-variants';
import ServerCreator from '../ServerCreator/ServerCreator';

import localStorage from '../../Services/LocalStorage';
import KeyCreation from '../KeyCreation/KeyCreation';
import StoredServer from '../StoredServer/StoredServer';
import { Server } from '../../Models/Server';

import { getRandomStr } from '../../NonReduxServices/Random';
import StoredKey from '../StoredKey/StoredKey';
import { Key } from '../../Models/Key';

const parentDivStyle = {
  padding: '20px'
  // margin: "25% auto", /* 15% from the top and centered */
  //width: '80%'
};

const styleFull = {
  height: '100%',
  width: '100%'
};

const serversListDimensions = {
  height: '100%',
  width: '30%'
};

const divStyle = {
  overflowX: 'scroll',
  backgroundColor: Theme.plugin.backgroundColor,
  ...styleFull
};

const barStyle = {
  background: '#d0d0d0'
  // cursor: 'col-resize'
};

function ServerList({ servers, onEditClick }) {
  var serversDom = [];
  for (const key in servers) {
    var server = servers[key];
    serversDom.push(
      <StoredServer {...server} onEdit={onEditClick}>

      </StoredServer>
    );
  }

  return (
    <div style={{
      overflow: 'scroll'
    }}>
      <Title> Servers </Title>
      {serversDom}
    </div>
  );
}

function KeyList({ keys, onEditClick }) {
  var keysDom = [];
  for (const key in keys) {
    var sshkey = keys[key];
    keysDom.push(
      <StoredKey {...sshkey}
                 onClick={(d) => onEditClick(d)}>
      </StoredKey>
    );
  }

  return (
    <div style={divStyle}>
      <Title> Keys </Title>
      {keysDom}
    </div>
  );
}

function KeysSection({ onAddClick, onShowClick }) {

  return (
    <>
      <Subtitle> Keys </Subtitle>
      <SelectableItem onClick={onShowClick}>
        <Subtitle> Show list </Subtitle>
        <ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
      </SelectableItem>
      <SelectableItem onClick={onAddClick}>
        <Subtitle> Create new </Subtitle>
        <Add htmlColor={Theme.plugin.color} fontSize="small"> </Add>
      </SelectableItem>
    </>
  );
}

function ServerSection({ onAddClick, onQuickClick, onShowClick }) {

  return (
    <>
      <Subtitle> Servers </Subtitle>

      <SelectableItem onClick={onShowClick}>
        <Subtitle> Show list </Subtitle>
        <ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
      </SelectableItem>

      <SelectableItem onClick={onAddClick}>
        <Subtitle> Create new </Subtitle>
        <Add htmlColor={Theme.plugin.color} fontSize="small"> </Add>
      </SelectableItem>

      <SelectableItem onClick={onQuickClick}>
        <Subtitle> Quick connection </Subtitle>
        <ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
      </SelectableItem>
    </>
  );

}


class AdminMenu extends Component {

  constructor(props) {
    super(props);
    this.state = {
      showServerCreation: false,
      showKeyCreation: false,
      server: {
        id: '',
        username: 'testuser',
        password: 'tiger',
        host: 'localhost',
        name: '',
        port: 2222,
        keyid: null
      },
      key: {
        name: '',
        privateKey: '',
        passphrase: '',
        id: null
      },
      showList: 'servers'
    };
  }

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch(localStorage.actions.getServers());
    dispatch(localStorage.actions.getKeys());
  }

  hideModal() {
    this.setState({ showServerCreation: false, showKeyCreation: false });
  }

  onAddServer() {
    const { server } = this.state;
    server.id = getRandomStr(25);
    this.setState({ server });
    this.showServerModal();
  }

  onKeyEdit(key : Key){
    console.log("key in list", key);
    this.setState({ key });
    this.showKeyModal();
  }

  onServerEdit(server: Server) {
    this.setState({ server });
    this.showServerModal();
  }

  showServerModal() {

    this.setState({ showServerCreation: true });
  }

  onAddKey() {
    const { key } = this.state;
    key.id = getRandomStr(25);
    this.setState({ key });
    this.showKeyModal();
  }

  showKeyModal() {
    this.setState({ showKeyCreation: true });
  }

  onLoginChange(server) {
    console.log("fired onLoginChange", server);
    this.setState({ server });
  }

  onKeyChange(key) {
    this.setState({ key });
  }

  onNewServer() {
    const { dispatch } = this.props;
    const { server } = this.state;
    this.hideModal();


    dispatch(localStorage.actions.storeServer(server));
  }

  onNewKey() {
    const { dispatch } = this.props;
    const { key } = this.state;
    this.hideModal();
    dispatch(localStorage.actions.storeKey(key));
  }



  render() {
    const { servers, keys } = this.props;
    const { showServerCreation, showKeyCreation, showList, server, key } = this.state;

    var listShowing = null;
    if (showList === 'servers')
      listShowing = <ServerList servers={servers} onEditClick={(s) => this.onServerEdit(s)}> </ServerList>;
    if (showList === 'keys')
      listShowing = <KeyList    keys={keys}       onEditClick={(k) => this.onKeyEdit(k)}> </KeyList>;

    return (
      <div style={divStyle}>

        <Container style={styleFull}>

          <Section style={{
            height: '100%',
            width: '70%'
          }}>

            <ButtonModal show={showServerCreation} onCancel={() => this.hideModal()}
                         onAccept={() => this.onNewServer()}>
              <ServerCreator {...server} onChange={(server) => this.onLoginChange(server)}> </ServerCreator>
            </ButtonModal>

            <ButtonModal show={showKeyCreation} onCancel={() => this.hideModal()} onAccept={() => this.onNewKey()}>
              <KeyCreation {...key} onChange={(k) => this.onKeyChange(k)}> </KeyCreation>
            </ButtonModal>

            <div style={parentDivStyle}>
              <Title> SSSH super secure shell </Title>

              <Container>
                <Section>
                  <ServerSection onAddClick={() => this.onAddServer()}
                                 onShowClick={() => this.setState({ showList: 'servers' })}> </ServerSection>

                </Section>

                <Section>
                  <KeysSection onAddClick={() => this.onAddKey()}
                               onShowClick={() => this.setState({ showList: 'keys' })}> </KeysSection>
                </Section>

              </Container>

            </div>

          </Section>
          <Bar size={1} style={barStyle}/>


          <Section style={serversListDimensions} defaultSize={400}>
            {listShowing}
          </Section>

        </Container>

      </div>
    );

  }
}


function mapStateToProps(state) {
  return {
    ...state.commandsList,
    ...state.localStorage
  };
}

export default connect(mapStateToProps)(AdminMenu);
