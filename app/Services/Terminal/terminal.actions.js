import { terminalConstants } from './terminal.constants';

export const terminalActions = {
    processPWD: (pwd) => {
        return { type: terminalConstants.PWD_PROCESSED, pwd };
    },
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
