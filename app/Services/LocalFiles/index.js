import localFilesReducer from './LocalFiles.reducer'
import { localFileConstants } from './LocalFiles.constants';
import { localFilesActions } from './LocalFiles.actions';


const service = {
  name : "localFiles",
  reducer : localFilesReducer,
  constants : localFileConstants,
  actions : localFilesActions
};

export default service;
