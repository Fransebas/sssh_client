import { Key } from './Key';

export interface Server {
  name : string;
  host : string;
  port : number;
  username : string;
  password : string;
  id : string;
  key : Key;
}
