import React, {Component} from 'react';
import {connect} from 'react-redux';
import { recentCommands } from '../../Services/RecentCommands';
import {Theme} from '../../Themes/Themes'
import terminal from '../../Services/Terminal'

import {Command} from '../ComonComponents/Command'

import './RecentCommands.css'

// const commandDiv = {
//     //backgroundColor: Theme.plugin.backgroundColor,
//     color: Theme.plugin.color,
//     padding : "5px",
//     fontFamily : 'monospace'
// };
//
//
// function Command({command, onClick}) {
//     return (
//         <div className='hoverable' style={commandDiv} onClick={() => onClick(command.Cmnd)}>
//             {command.Cmnd}
//         </div>
//     );
// }


const parentDiv = {
    width: "100%",
    height: "100%",
    overflowX: "scroll",
    overflowY: "scroll",
    backgroundColor: Theme.plugin.backgroundColor,
};


class RecentCommands extends Component {

    constructor(props) {
        super(props);
    }


    componentDidMount() {
      const { dispatch } = this.props;
      dispatch(recentCommands.actions.gettingCommands());
    }

    OnCommandClick(command) {
        console.log("supose to fire action", command);
        const {dispatch} = this.props;
        dispatch(terminal.actions.write(command))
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
                    onRunClick={(cmnd) => this.OnCommandClick(cmnd)}>
                </Command>);
            i++;
        });

        return (
            <div id="lamacarena" style={parentDiv}>
                {DOMCommands}
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        ...state.recentCommands,
    };
}

export default connect(mapStateToProps)(RecentCommands);
