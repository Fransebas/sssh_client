import Store from 'electron-store';
import { localStorageConstants } from './local-storage.constants';
import { Server } from '../../Models/Server';
import { Key } from '../../Models/Key';

const store = new Store();

export const localStorageActions = {
  getValue: (key) => {
    return {
      val: store.get(key),
      key,
      type: localStorageConstants.GET_KEY
    };
  },

  setValue: (key, value) => {
    store.set(key, value);
    return {
      val: value,
      key,
      type: localStorageConstants.SET_KEY
    };
  },
  delValue: (key) => {
    store.delete(key);
    return {
      val: null,
      key,
      type: localStorageConstants.DET_KEY
    };
  },
  storeServer: (server: Server) => {
    store.set('servers.' + server.name, server);
    return {
      val: server,
      key: 'servers.' + server.name,
      type: localStorageConstants.SET_KEY
    };
  },
  deleteServer: (server: Server) => {
    store.delete('servers.' + server.name);
    return {
      val: null,
      key: 'servers.' + server.name,
      type: localStorageConstants.DET_KEY
    };
  },
  getServers: () => {
    return {
      val: store.get('servers'),
      key: 'servers',
      type: localStorageConstants.GET_KEY
    };
  },
  storeKey: (key: Key) => {
    store.set('keys.' + key.id, key);
    return {
      val: key,
      key: 'keys.' + key.id,
      type: localStorageConstants.SET_KEY
    };
  },
  deleteKey: (key: Key) => {
    store.delete('keys.' + key.id);
    return {
      val: null,
      key: 'keys.' + key.id,
      type: localStorageConstants.DET_KEY
    };
  },
  getKeys: () => {
    return {
      val: store.get('keys'),
      key: 'keys',
      type: localStorageConstants.GET_KEY
    };
  }
};
