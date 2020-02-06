import { exec } from '../Exec';

export class KeyStorage {

    getKeys(){
        localStorage.getItem('serverkeys')
    }


    async publicKeyFromPrivate(privateKey : string){
	    var pubKey = await exec(`ssh-keygen -y -f /dev/stdin <<< '${privateKey}'`);
	    return pubKey;
    }

}
