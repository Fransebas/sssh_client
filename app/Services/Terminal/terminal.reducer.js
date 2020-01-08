import { terminalConstants } from './terminal.constants';


export const initialState = {
  command: null,
  resize : true
};


const terminalReducer = (state = initialState, action) => {
  switch (action.type) {
    case terminalConstants.NEW_COMMAND:
      return {
        ...state,
        command : action.command,
        a : "asdf"
      };
    case terminalConstants.ERASE_COMMAND:
      return{
        ...state,
        command : null
      };
    case terminalConstants.RESIZE:
      return {
        ...state,
        resize : !state.resize
      }
    default:
      return state;
  }
};

export default terminalReducer;
