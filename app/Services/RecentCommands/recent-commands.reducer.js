import { recentCommandsConstants } from './recent-commands.constants';


export const initialState = {
  commands: []
};


const recentCommandReducer = (state = initialState, action) => {
  switch (action.type) {
    case recentCommandsConstants.RC_RECEIVING_COMMANDS_SUCCESS:
      return {
        ...state,
        commands : state.commands.concat(action.commands)
      };
    default:
      return state;
  }
};

export default recentCommandReducer
