import Store from 'electron-store';
import { Server } from '../../Models/Server';


const store = new Store();

export const localStorageSerivce = {
  getKey : (key) => {
    store.get(key)
  },
  storeServer : (server : Server, config) => {
    store.set("servers." + server.name, server)
  },
  deleteServer : (server : Server, config) => {
    store.delete("servers." + server.name)
  },
  getServers : () => {
    store.get("servers")
  }
};
