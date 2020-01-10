import React, { Component } from 'react';
import { connect } from 'react-redux';
import ssh from '../../Services/SSH';
import { Input } from '../BuildingBlocks/GUI/Input';
import { Theme } from '../../Themes/Themes';
import localStorage from '../../Services/LocalStorage';
import { Selector } from '../BuildingBlocks/GUI/Selector';
import { Key } from '../../Models/Key';

const backgroundDiv = {
  backgroundColor: Theme.plugin.backgroundColor,
  color: Theme.plugin.color,
};

export class ServerCreator extends Component {

  constructor(props) {
    super(props);
  }

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch(localStorage.actions.getKeys());
  }

  OnValueChange(value){
    const { keys, username, password, host, name, port, onChange, keyid  } = this.props;
    onChange && onChange({ username, password, host, name, port, keyid, ...value });
  }

  onKeySelected(val){
    const { keys, username, password, host, name, port, onChange  } = this.props;
    var keyid = val.value.id;
    onChange && onChange({ keyid, username, password,  name, port, host });
  }


  render() {
    const { keys, username, password, host, name, port  } = this.props;
    var tags = [];
    var values = [];

    for (const key in keys){
      var val : Key = keys[key];
      tags.push(val.name);
      values.push(val)
    }

    return (
      <div style={backgroundDiv}>

        <Input name={"name"} type="text" value={name} onChange={(val) => this.OnValueChange(val)}> Name </Input>
        <Input name={"host"} type="text" value={host} onChange={(val) => this.OnValueChange(val)}> Host </Input>
        <Input name={"port"} type="text" value={port} onChange={(val) => this.OnValueChange(val)}> Port </Input>
        <Input name={"username"} type="text" value={username} onChange={(val) => this.OnValueChange(val)}> Username </Input>
        <Input name={"password"} type="text" value={password} onChange={(val) => this.OnValueChange(val)}> Password </Input>
        <Selector tags={tags} values={values} onChange={(val) => this.onKeySelected(val )} > Key </Selector>

      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    ...state.localStorage
  };
}

export default connect(mapStateToProps)(ServerCreator);
