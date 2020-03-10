import React, {Component} from 'react';
import {connect} from 'react-redux';
import {Theme} from "../../../Themes/Themes";
import { Loading } from '../../../components/BuildingBlocks/GUI/Loading';


const parentDiv = {
    width : "100%",
    height : "100%",
    overflowX : "scroll",
    overflowY: "scroll",
    backgroundColor:  Theme.plugin.backgroundColor,
    fontFamily : Theme.fontFamily,
    color : Theme.plugin.color,
    whiteSpace: "pre"
};

class Man extends Component {


    render(){
        const {manpage} = this.props;

        if (manpage === "" || manpage === null || manpage === undefined)
        	return (<Loading/>);

        return (
            <div style={parentDiv} dangerouslySetInnerHTML={{ __html: manpage}}>
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        ...state.man,
        //socket: state.socket
    };
}

export default connect(mapStateToProps)(Man);
