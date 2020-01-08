import {localFileConstants} from './LocalFiles.constants';


export const initialState = {
  path : ""
};

const localFilesReducer = (state = initialState, action) => {
  switch (action.type) {
    case localFileConstants.LOCAL_FILE_SELECTED:
      return {
        ...state,
        path : action.path
      };
    default:
      return state;
  }
};

export default localFilesReducer;
