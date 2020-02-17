import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Title } from '../BuildingBlocks/GUI/Title';
import StoredServer from '../StoredServer/StoredServer';
import StoredKey from '../StoredKey/StoredKey';
import ssh from '../../Services/SSH';
import { Key } from '../../Models/Key';
import localStorage from '../../Services/LocalStorage';



const divStyle = {
  overflow: 'scroll'
};

class KeyList extends Component{

  onKeyClick(key : Key){
    const { dispatch } = this.props;
    // dispatch(ssh.dispatchActions().startConnection(
    //   { ...key }
    // ));
  }

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch(localStorage.dispatchActions().getKeys());
  }


  render(){
    const { keys } = this.props;

    var keysDom = [];
    for (const key in keys) {
      var sshkey = keys[key];
      keysDom.push(
        <StoredKey {...sshkey}
                      onClick={(d) => this.onKeyClick(d)}>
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
}

function mapStateToProps(state) {
  return {
    ...state.localStorage
  };
}

export default connect(mapStateToProps)(KeyList);
