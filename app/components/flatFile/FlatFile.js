import React, { Component } from 'react';
import { connect } from 'react-redux';
import Files from '../../Services/SFTP';
import Icon from '@material-ui/core/Icon';
import './FlatFile.css';
import { Theme } from '../../Themes/Themes';
import FileCopy from '@material-ui/icons/FileCopy';
import CloudDownload from '@material-ui/icons/CloudDownload';
import IconButton from '@material-ui/core/IconButton/IconButton';


import { CopyToClipboard } from 'react-copy-to-clipboard';
import { SelectableItem } from '../GUI/SelectableItem';
import { Text } from '../GUI/Text';


const childStyle = {
  paddingLeft: '10px'

};

class FlatFile extends Component {

  fileSelected() {
    const { dispatch, file } = this.props;
    dispatch(Files.actions.getFiles(file.absolutePath));
  }

  onMouseOver() {

  }

  render() {
    const { file, children, onDownload } = this.props;
    return (
      <React.Fragment>
        {/* <div
          className="hoverable"
          align="left"
          style={{ ...textStyle, ...divStyle }}
          onDoubleClick={() => this.fileSelected()}>*/}

          <SelectableItem onClick={() => this.fileSelected()}>


            <React.Fragment>
              <span>{file.isDirectory ? <Icon> folder </Icon> : null} </span>
              <Text> {file.name} </Text>
            </React.Fragment>


            <React.Fragment>

              <IconButton aria-label="input" size="small" onClick={(e) => {
                e.stopPropagation();
                onDownload && onDownload(file.absolutePath);
              }}>
                <CloudDownload htmlColor={Theme.plugin.color} fontSize="small"/>
              </IconButton>
              <CopyToClipboard text={file.absolutePath}>
                <IconButton aria-label="input" size="small" onClick={(e) => {
                  e.stopPropagation();
                }}>
                  <FileCopy htmlColor={Theme.plugin.color} fontSize="small"/>
                </IconButton>
              </CopyToClipboard>

            </React.Fragment>

          </SelectableItem>


        <div style={childStyle}>
          {children}
        </div>
      </React.Fragment>
    );
  }
}

File.propTypes = {
  file: {
    name: '/'
  }
};

function mapStateToProps(state) {
  return {
    ...state
  };
}

export default connect(mapStateToProps)(FlatFile);
