import terminalReducer from './terminal.reducer';
import { terminalConstants } from './terminal.constants';
import { terminalActions } from './terminal.actions';

const terminal = {
  name : "terminal",
  reducer : terminalReducer,
  constants : terminalConstants,
  actions : terminalActions
};

export default terminal;
