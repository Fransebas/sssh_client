import sshReducer from './ssh.reducer';
import { sshConstants } from './ssh.constants';
import { sshActions } from './ssh.actions';

export const ssh = {
  name : "ssh",
  reducer : sshReducer,
  constants : sshConstants,
  actions : sshActions
};

export default ssh;
