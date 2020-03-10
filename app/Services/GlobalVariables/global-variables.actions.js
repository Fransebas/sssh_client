import { createSSSHAction, createStandardAction } from '../utils';
import { globalVariablesService } from './global-variables.sevice';
import { globalVariablesConstants } from './global-variables.constants';

export const globalVariablesActions = {
  getGlobalVars : createStandardAction(globalVariablesService.getVars, globalVariablesConstants, "VARS_GET_GLOBAL", "globalVars")
}
