import globalVariablesReducer from './global-variables.reducer';
import { globalVariablesConstants } from './global-variables.constants';
import { globalVariablesActions } from './global-variables.actions';

export const globalVariables = {
  name : "globalVariables",
  reducer : globalVariablesReducer,
  constants : globalVariablesConstants,
  actions : globalVariablesActions
};

export default globalVariables;
