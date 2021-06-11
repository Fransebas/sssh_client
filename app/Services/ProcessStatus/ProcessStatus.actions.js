import { ProcessStatusConstants } from './ProcessStatus.constants';
import { createStandardAction } from '../utils';
import { processStatusService } from './ProcessStatus.service';

export const ProcessStatusActions = {
    getProcess: () => createStandardAction(processStatusService.getProcess, ProcessStatusConstants, 'PS_GET', 'processList')
};
