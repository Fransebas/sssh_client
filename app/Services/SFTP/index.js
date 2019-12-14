import filesReducer from './SFTP.reducer';
import { filesConstants } from './SFTP.constants';
import { filesActions } from './SFTP.actions';

const service = {
  name : "files",
  reducer : filesReducer,
  constants : filesConstants,
  actions : filesActions
};

export default service;
