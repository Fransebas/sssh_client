import React, {Component} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {FileModel} from "../../../Models/FileModel";
import {commandsActions} from "../../../Services/index";
import Icon from '@material-ui/core/Icon';
import {Rtif } from '../../miselaneus/rtif'
import './FlatFile.css'

const childStyle = {
    paddingLeft : "10px",

};

const divStyle = {
    height : "25px",
    overflow : "visible"
};

const textStyle = {
    font : "monaco",

};

class Layout extends Component {

    fileSelected() {
        const {dispatch, file} = this.props;
        console.log("file clicked");
        dispatch(commandsActions.getFiles(file));
    }

    onMouseOver(){

    }

    render() {
        const {file, children} = this.props;
        return (
            <React.Fragment>
                <div
                    className="hoverable"
                    align="left"
                    style={{textStyle, ...divStyle}}
                    onClick={() => this.fileSelected(file)} >
                    <span>{ file.isFolder() ? <Icon> folder </Icon> : null } </span>

                    <a > {file.getRelativePath()} </a>

                </div>
                <div style={childStyle}>
                    { children }
                </div>
            </React.Fragment>
        );
    }
}

File.propTypes = {
    file: PropTypes.instanceOf(FileModel)
};

function mapStateToProps(state) {
    return {
        state
    };
}

export default connect(mapStateToProps)(Layout);
