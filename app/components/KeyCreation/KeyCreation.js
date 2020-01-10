import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Input } from '../BuildingBlocks/GUI/Input';

class KeyCreation extends Component {
  constructor(props) {
    super(props);
  }

  onValueChange(val) {
    const { name, privateKey, passphrase, id, onChange } = this.props;
    this.setState(val);
    console.log("key", { name, privateKey, passphrase, id});
    onChange && onChange({ name, privateKey, passphrase, id, ...val });
  }

  render() {
    const { name, privateKey, passphrase, id , onChange } = this.props;

    return (
      <div>

        <Input name={'name'} type="text" value={name} onChange={(val) => this.onValueChange(val)}> Name </Input>
        <Input name={'privateKey'} type="textarea" value={privateKey} onChange={(val) => this.onValueChange(val)}>
          Private Key
        </Input>
        <Input name={'passphrase'} type="text" value={passphrase}
               onChange={(val) => this.onValueChange(val)}> Passphrase (if any) </Input>

      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    ...state
  };
}

export default connect(mapStateToProps)(KeyCreation);
