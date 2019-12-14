import React, { Component } from 'react';
import { connect } from 'react-redux';
import StoredServer from '../StoredServer/StoredServer';
import localStorage from '../../Services/LocalStorage';
import { Title } from '../GUI/Title';

const divStyle = {
  overflow: 'scroll'
};

class ServerList extends Component {

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch(localStorage.actions.getServers());
  }


  render() {
    const { servers } = this.props;

    var serversDom = [];
    for (const key in servers) {
      var server = servers[key];
      serversDom.push(
        <StoredServer {...server}>

        </StoredServer>
      );
    }

    return (
      <div style={divStyle}>
        <Title> Servers </Title>
        {serversDom}
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    ...state.localStorage
  };
}

export default connect(mapStateToProps)(ServerList);
