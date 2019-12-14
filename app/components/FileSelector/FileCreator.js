import React, { Component } from 'react';
import { connect } from 'react-redux';
import FileSelector from './FileSelector';

export class FileCreator extends Component {

  constructor(props) {
    super(props);
    this.state = {
      basePath : "",
      name : ""
    }
  }

  onLocationChange(e){
    const { onChange } = this.props;
    const { basePath, name } = this.state;
    onChange && onChange(basePath + "/" + name);
    this.setState({basePath : e});
  }

  onFileNameChange(e){
    const { onChange } = this.props;
    const { basePath } = this.state;
    var name = e.target.value;
    onChange && onChange(basePath + "/" + name);
    this.setState({name})
  }

  render() {
    const { basePath, name } = this.state;
    return (<div>
      <div>
        <FileSelector onChange={(e)=>this.onLocationChange(e)}  >
          Location
        </FileSelector>
      </div>
      <div>
        Name: <input type="text" onInput={ (e) => this.onFileNameChange(e)} />
      </div>
      <div>
        Result: { basePath + "/"  + name }
      </div>
    </div>);
  }
}

function mapStateToProps(state) {
  return {
    ...state
  };
}

export default connect(mapStateToProps)(FileCreator);

