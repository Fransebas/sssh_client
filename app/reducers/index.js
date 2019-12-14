// @flow
import { combineReducers } from 'redux';
import { connectRouter } from 'connected-react-router';

import commands from './CommandsReducer';
import commandsList from './CommandsList.reducer';
import man from './Man.reducer';
import Files from '../Services/SFTP'
import LocalFiles from "../Services/LocalFiles"
import terminal from "../Services/Terminal"
import recentCommands from '../Services/RecentCommands';
import { ssh } from '../Services/SSH';
import localStorage from '../Services/LocalStorage';
import globalVariables from '../Services/GlobalVariables';

export default function createRootReducer(history: History) {
  var reducers = {
    router: connectRouter(history),
    commands,
    commandsList,
    man,
  };
  reducers[globalVariables.name] = globalVariables.reducer;
  reducers[localStorage.name] = localStorage.reducer;
  reducers[ssh.name] = ssh.reducer;
  reducers[recentCommands.name] = recentCommands.reducer;
  reducers[terminal.name] = terminal.reducer;
  reducers[LocalFiles.name] = LocalFiles.reducer;
  reducers[Files.name] = Files.reducer;
  return combineReducers<{}, *>(reducers);
}
