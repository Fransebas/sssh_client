
import { globalVariablesConstants } from './global-variables.constants';


export const initialState = {
  globalVars: []
};


const globalVariablesReducer = (state = initialState, action) => {
  switch (action.type) {
    case globalVariablesConstants.VARS_GET_GLOBAL_FULFILLED:
      return {

        ...state,
        globalVars : action.globalVars,
      };
    default:
      return state;
  }
};

export default globalVariablesReducer
