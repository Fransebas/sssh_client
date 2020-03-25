
import { globalVariablesConstants } from './global-variables.constants';


export const initialState = {
  globalVars: []
};


const globalVariablesReducer = (state = initialState, action) => {
  switch (action.type) {
    case globalVariablesConstants.VARS_GET_GLOBAL_FULFILLED:
      console.log("action.globalVars", action.globalVars);
      console.log("action", action);
      return {

        ...state,
        globalVars : action.globalVars,
      };
    default:
      return state;
  }
};

export default globalVariablesReducer
