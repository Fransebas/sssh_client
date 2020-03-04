import axios from 'axios';
import { SSSHClient } from '../NonReduxServices/SSH/SSSHClient';
import { SSHMultithreadClient } from '../NonReduxServices/SSH/SSHMultithread/SSHInterface';
import { SFTPMultithreadClient } from '../NonReduxServices/SSH/SSHMultithread/SFTPInterface';
import { SFTPClient } from '../NonReduxServices/SSH/SFTP/SFTPClient';

export function createStandardAction(operation, constants, type, parameter) : (p : any) => {} {
  return (...parameters) => {

    return dispatch => {
      dispatch(request(...parameters));

      return operation(...parameters)
        .then(data => {
          dispatch(success(data));
          return data;
        }).catch(error => {
          dispatch(failure(error));
          return Promise.reject(error);
        });
    };

    function request(...parameters) {
      return { type: constants[type + '_REQUEST'], parameters };
    }

    function success(data) {
      return { type: constants[type + '_SUCCESS'], [parameter]: data };
    }

    function failure(error) {
      return { type: constants[type + '_FAILURE'], error };
    }
  };
}


export function createSocketAction(operation, event, socket, constants, type, responseName) {
  return dispatch => {
    socket.On(event, (data) => {
      dispatch(success(operation(data)));
    });
  };

  function request(...parameters) {
    return { type: constants[type + '_REQUEST'], parameters };
  }

  function success(data) {
    return { type: constants[type + '_SUCCESS'], [responseName]: data };
  }

  function failure(error) {
    return { type: constants[type + '_FAILURE'], error };
  }
}

export function createSSSHAction(operation, tag : string, sshClient : SSSHClient, constants, type : string, responseName) {
  return dispatch => {
  	console.log("tag",tag);
    sshClient.openChannel(tag, (data) => {
      dispatch(success(operation(data)));
    })//.then();
  };

  function request(...parameters) {
    return { type: constants[type + '_REQUEST'], parameters };
  }

  function success(data) {
    return { type: constants[type + '_SUCCESS'], [responseName]: data };
  }

  function failure(error) {
    return { type: constants[type + '_FAILURE'], error };
  }
}


export const server = axios.create({
  baseURL: 'http://127.0.0.1:2000/'
});

server.interceptors.response.use(response => {
  // Check internal response object for errors
  if (response.status !== 200) {
    // Reject unsuccessful promises
    // console.log("asdfalsjk");
    return Promise.reject(response.data);
  }
  // Pass internal response object
  return response.data;
});


// export var sshClient = new SSHMultithreadClient();
// export var sftpClient = new SFTPMultithreadClient(sshClient.client);


export var sshClient = new SSSHClient();
export var sftpClient = new SFTPClient(sshClient);



export function randomString(length) {
	var result           = '';
	var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	var charactersLength = characters.length;
	for ( var i = 0; i < length; i++ ) {
		result += characters.charAt(Math.floor(Math.random() * charactersLength));
	}
	return result;
}


// server.interceptors.response.use(response => {
//   console.log("response",response);
//   // Check internal response object for errors
//   if (response.status !== 200) {
//     // Reject unsuccessful promises
//     console.log("asdfalsjk");
//     return Promise.reject(response.data);
//   }
//   console.log("AL;SDFJLASJFDLA");
//   // Pass internal response object
//   return response.data;
// });
