import { createStandardAction } from '../utils';
import { filesConstants } from './SFTP.constants';
import { filesService } from './SFTP.service';


export const filesActions = {
	getFiles: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_INFO', 'newFiles'),
	getRawFiles: createStandardAction(filesService.getRawFiles, filesConstants, 'FILES_LS', 'newFiles'),
	getPrevRoot: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_PREV', 'newFiles'),
	getNextRoot: createStandardAction(filesService.getFiles, filesConstants, 'FILES_LS_NEXT', 'newFiles'),
	getFileInfo: createStandardAction(filesService.getFileInfo, filesConstants, 'FILES_INFO', 'info'),
	scpDownload: createStandardAction(filesService.scpDownload, filesConstants, 'FILES_DOWNLOAD', 'upload'),
	scpUpload: createStandardAction(filesService.scpUpload, filesConstants, 'FILES_UPLOAD', 'download')
};
