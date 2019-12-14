import { localStorageReducer } from './local-storage.reducer';
import { localStorageConstants } from './local-storage.constants';
import { localStorageActions } from './local-storage.actions';

const localStorage = {
  name : "localStorage",
  reducer : localStorageReducer,
  constants : localStorageConstants,
  actions : localStorageActions
};

export default localStorage;
