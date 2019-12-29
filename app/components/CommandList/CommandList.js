import React, {Component} from 'react';
import {connect} from 'react-redux';
import { Theme } from '../../Themes/Themes'
import { commandListActions } from  '../../Services/CommandList/CommandList.service'

import { Command } from '../ComonComponents/Command'
import terminal from '../../Services/Terminal'
import { manActions } from '../../Services/Man/Man.service'
import { FastList } from '../AbstractionLayer/List';

const parentDiv = {
    width : "100%",
    height : "100%",
    overflowX : "scroll",
    overflowY: "scroll",
    backgroundColor:  Theme.plugin.backgroundColor,
};


class CommandsList extends Component {

    constructor(props) {
        super(props);
    }


    componentDidMount() {
        const {dispatch} = this.props;
        dispatch(commandListActions.getCommands());
    }

    OnRunComndClick(command){
        const {dispatch} = this.props;
        dispatch(terminal.actions.write(command))
    }

    OnInfoComndClick(command){
        const {dispatch} = this.props;
        dispatch(manActions.getManPage(command))
    }


    render() {
        const {commands} = this.props;
        var DOMCommands = [];
        var i = 0;
        commands.forEach(command => {
            DOMCommands.push(
                <Command
                    key={command.Cmnd+i}
                    command={command.Cmnd}
                    onRunClick={(cmnd) => this.OnRunComndClick(cmnd)}
                    onInfoClick={(cmnd) => this.OnInfoComndClick(cmnd)}
                >
                </Command>);
            i++;
        });

        return (
            <div id="lamacarena" style={parentDiv}>
                {/*{DOMCommands}*/}
              <FastList elementSize={35} elements={DOMCommands}  > </FastList>
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        ...state.commandsList
    };
}

export default connect(mapStateToProps)(CommandsList);
