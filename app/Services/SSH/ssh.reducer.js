import { sshConstants } from './ssh.constants';

const initialState = {
  user: null
};

const sshReducer = (state = initialState, action) => {
  switch (action.type) {
    case sshConstants.SSH_CONNECT_SUCCESS:
      return {
        ...state,
        isConnected: action.isConnected
      };
    default:
      return state;
  }
};

export default sshReducer;
