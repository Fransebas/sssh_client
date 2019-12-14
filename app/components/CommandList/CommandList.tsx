import React, {Component} from 'react';
import {connect} from 'react-redux';
import { Theme } from '../../Themes/Themes'
import { commandListActions } from  '../../Services/CommandList/CommandList.service'

import { Command, CommandProps } from '../ComonComponents/Command';
import terminal from '../../Services/Terminal'
import { manActions } from '../../Services/Man/Man.service'
import { FastList } from '../AbstractionLayer/List';
import {
  CommandModel,
  CommandType,
  ComponentInterface,
  DispatchableComponentInterface
} from '../../Models/models.utils';

const parentDiv = {
    width : "100%",
    height : "100%",
    backgroundColor:  Theme.plugin.backgroundColor,
};

export interface CommandsListProps extends DispatchableComponentInterface{
  commands : CommandModel[];
}

class CommandsList extends React.Component<CommandsListProps, any> {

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
        var DOMCommands : JSX.Element[] = [];
        var i = 0;
        commands.forEach(command => {
            DOMCommands.push(
                <Command
                    key={command.Cmnd+i}
                    command={command.Cmnd}
                    onRunClick={(cmnd?: CommandType) => this.OnRunComndClick(cmnd)}
                    onInfoClick={(cmnd?: CommandType) => this.OnInfoComndClick(cmnd)}
                > </Command>);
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
