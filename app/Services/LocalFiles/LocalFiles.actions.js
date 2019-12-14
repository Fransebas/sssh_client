import {localFileConstants} from './LocalFiles.constants';

export const localFilesActions = {
  onFileSelected: (filePath) => {
    return {
      type: localFileConstants.LOCAL_FILE_SELECTED,
      path: filePath
    };
  }
};
