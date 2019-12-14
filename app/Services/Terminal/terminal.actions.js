import { terminalConstants } from './terminal.constants';


export const terminalActions = {
  write: (command) => {
    return { type: terminalConstants.NEW_COMMAND, command };
  },
  erase: () => {
    return { type: terminalConstants.ERASE_COMMAND };
  },
  resize: () => {
    return { type: terminalConstants.RESIZE };
  }
};
