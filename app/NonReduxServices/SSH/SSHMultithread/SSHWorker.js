import { VirtualWorkerServer } from '../../WorkerVirtualizer/VirtualWorkerServer';
import { SSHServerInterface } from './SSHServerInterface';


var ssh = new SSHServerInterface();
var virtualServer  = new VirtualWorkerServer(ssh);


