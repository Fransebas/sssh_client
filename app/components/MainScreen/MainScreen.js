// @flow
import React, { Component } from 'react';

import Login from '../ServerCreator/ServerCreator';
import RecentCommands from '../RrecentCommands/RecentCommands.coponent';
import Man from '../Man/Man';
import { connect } from 'react-redux';
import Files from '../Files/Files';
import XTerm from '../XTerm/XTerm';
import { Container, Section, Bar } from 'react-simple-resizer';
import terminal from '../../Services/Terminal';
import { TopBar } from '../TopBar/TopBar';
import AdminMenu from '../AdminMenu/AdminMenu';

import CommandList from '../CommandList/CommandList'

type Props = {
  increment: () => void,
  incrementIfOdd: () => void,
  incrementAsync: () => void,
  decrement: () => void,
  counter: number
};

const styleFull = {
  height: '100%',
  width: '100%'
};

const barStyle = {
  background: '#000000',
  cursor: 'col-resize'
};

class MainScreen extends Component<Props> {
  props: Props;

  onTerminalResize() {
    const { dispatch } = this.props;
    dispatch(terminal.actions.resize());
  }

  render() {
    const { isConnected } = this.props;

    if (isConnected) {
      return (
        <div style={{
          height: '100%',
          width: '100%',
          position: 'absolute'
        }}>
          <TopBar> </TopBar>
          <Container style={styleFull} afterResizing={() => this.onTerminalResize()}>

            <Section style={styleFull}>
              <Files> </Files>
            </Section>
            <Bar size={3} style={barStyle}/>


            <Section>
              <Container vertical={true} style={styleFull} afterResizing={() => this.onTerminalResize()}>
                <Section>
                  <XTerm>

                  </XTerm>
                </Section>
                <Bar size={3} style={barStyle}/>

                <Section>
                  <Man> </Man>
                </Section>

              </Container>
            </Section>
            <Bar size={3} style={barStyle}/>

            <Section>
              <Container vertical={true} style={styleFull}>
                <Section>
                  <RecentCommands> </RecentCommands>
                </Section>
                <Bar size={3} style={barStyle}/>
                <Section>
                  <CommandList> </CommandList>
                </Section>
              </Container>
            </Section>

          </Container>
        </div>
      );
    } else {
      return (
        <div style={{
          height: '100%',
          width: '100%',
          position: 'absolute'
        }}>
          <AdminMenu>

          </AdminMenu>
        </div>
      );
    }
  }
}

function mapStateToProps(state) {
  return {
    ...state.ssh
  };
}

export default connect(mapStateToProps) (MainScreen);
