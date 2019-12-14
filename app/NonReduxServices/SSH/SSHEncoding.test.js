// import { SSHEncoding } from './SSHEncoding'
// import {createStandardAction, server} from '../../Services/utils';
//
// test('encrypt and decrypt a string', () => {
//     var message = "123456789ABCDEGH";
//     var encoder = new SSHEncoding("6368616e679520746869731070617373");
//     var res = encoder.encode(message);
//     console.log("res",res);
//     var resDecoded =  encoder.decode(JSON.stringify(res));
//     console.log("resDecoded",resDecoded);
//     expect(resDecoded).toBe(message);
// });
//
// test('send message to server and then decrypted', () => {
//     return new Promise((resolve, reject) => {
//         var message = "12345678910";
//         var encoder = new SSHEncoding("6368616e679520746869731070617373");
//         server.post("encrypt", message).then((res) => {
//             console.log("res",res);
//             var resDecoded =  encoder.decode(JSON.stringify(res));
//             console.log("resDecoded",resDecoded);
//             expect(resDecoded).toBe(message);
//             resolve();
//         });
//     });
// });
//
// test('send an encrypted message to server and receive the decrypted', () => {
//     return new Promise((resolve, reject) => {
//         var message = "12345678910";
//         var encoder = new SSHEncoding("6368616e679520746869731070617373");
//         var encrypted = encoder.encode(message);
//         server.post("decrypt", JSON.stringify(encrypted)).then((res) => {
//             console.log("res",res);
//             expect(res).toBe(message);
//             resolve();
//         });
//     });
// });
