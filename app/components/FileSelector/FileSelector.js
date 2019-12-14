import React, { Component } from 'react';
import LocalFile from '../../Services/LocalFiles'
import { connect } from 'react-redux';


function FileCreator(props) {

}

export class FileSelector extends Component {

  constructor(props) {
    super(props);
    this.state = { filePath: "" };
  }

  onFileSelected(e){
    const { dispatch } = this.props;
    console.log("e", e);
    dispatch(LocalFile.actions.onFileSelected("path lol"))
  }

  render(){
    const { children, onChange } = this.props;
    return (
      <div>
        { children }: <input webkitdirectory="true" type="file" name="myFile" onInput={ (e) => onChange(e.target.files[0].path)}   />
      </div>
    );
  }


}

function mapStateToProps(state) {
  return {
    ...state
  };
}

export default connect(mapStateToProps)(FileSelector);
