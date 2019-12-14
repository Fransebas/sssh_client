// let aesjs = require('aes-js');
//
// export class SSHEncoding {
//     key;
//
//     constructor(key){
//         this.key = key;
//     }
//
//     /**
//      * Encrypt the data with the given iv and the given key
//      * @param {string} data a string with the data to encrypt
//      * @return {EncryptedJSON} The EncryptedJSON
//      */
//     encode(data){
//         // First we need to transform the data to hex
//         var encryptedMsg = new EncryptedJSON();
//         encryptedMsg.messageSize = data.length;
//         data = this._fillBytes(aesjs.utils.utf8.toBytes(data));
//         encryptedMsg.iv = aesjs.utils.hex.fromBytes(this._makeiv());
//         encryptedMsg.encryptedMessage = this._encode(data, this.key, encryptedMsg.iv);
//         return encryptedMsg;
//     }
//
//     /**
//      * Encrypt the data with the given iv and the given key
//      * @param {string} data a string containing a JSON representation of a EncryptedJSON
//      * @return {string} The string with the decoded data
//      */
//     decode(data){
//         var encryptedMsg = JSON.parse(data);
//         var msg = this._decode(encryptedMsg.encryptedMessage, this.key, encryptedMsg.iv);
//         return msg.substr(0, encryptedMsg.messageSize);
//     }
//
//
//     /**
//      * Makes the message length a multiple of 16 and returns it on hex format
//      * @param {string} msgbytes a message in bytes
//      * @return {string} The filled string in hex format
//      * */
//     _fillBytes(msgbytes){
//         var hex = aesjs.utils.hex.fromBytes(msgbytes);
//         hex += this._randomStr((32 - (hex.length%32))%32);
//         return aesjs.utils.hex.toBytes(hex);
//     }
//
//     /**
//      * Encrypt the data with the given iv and the given key
//      * @param {string} data a string with the data to encrypt
//      * @param {string} key a string with the value of the key in hex format
//      * @param {string} iv initialization vector in hex
//      * @return {string} The string with the encoded data
//      */
//      _encode(dataBytes, key, iv) {
//         var keyBytes = aesjs.utils.hex.toBytes(key);
//         var ivBytes = aesjs.utils.hex.toBytes(iv);
//
//         var aesCbc = new aesjs.ModeOfOperation.cbc(keyBytes, ivBytes);
//         return aesjs.utils.hex.fromBytes(aesCbc.encrypt(dataBytes));
//     }
//
//     /**
//      * Decrypt the data with the given iv and the given key
//      * @param {string} data a string with the data to decrypt
//      * @param {string} key a string with the value of the key in hex format
//      * @param {string} iv initialization vector in hex
//      * @return {string} The string with the decoded data
//      */
//      _decode(data, key, iv) {
//         var dataBytes = aesjs.utils.hex.toBytes(data);
//         var keyBytes = aesjs.utils.hex.toBytes(key);
//         var ivBytes = aesjs.utils.hex.toBytes(iv);
//
//         var aesCbc = new aesjs.ModeOfOperation.cbc(keyBytes, ivBytes);
//         return aesjs.utils.utf8.fromBytes(aesCbc.decrypt(dataBytes));
//     }
//
//
//     _makeiv() {
//         return this._randomStr(16);
//     }
//
//     _randomStr(n) {
//         var result           = '';
//         var characters       = 'ABCDEF0123456789';
//         var charactersLength = characters.length;
//         for ( var i = 0; i < n; i++ )
//             result += characters.charAt(Math.floor(Math.random() * charactersLength));
//         return result;
//     }
// }
//
//
// class EncryptedJSON {
//     /** Initialization vector in hex format */
//     iv;
//
//     /** Encrypted message to be decoded */
//     encryptedMessage;
//
//     messageSize;
//
//     /*
//     * TODO: maybe add the algorithm in the JSON
//      */
// }
