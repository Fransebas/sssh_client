import { localStorageConstants } from './local-storage.constants';

export const initialState = {
  servers : {}
};


function isEmpty(obj) {

  // null and undefined are "empty"
  if (obj == null) return true;

  // Assume if it has a length property with a non-zero value
  // that that property is correct.
  if (obj.length > 0)    return false;
  if (obj.length === 0)  return true;

  // If it isn't an object at this point
  // it is empty, but it can't be anything *but* empty
  // Is it empty?  Depends on your application.
  if (typeof obj !== "object") return true;

  // Otherwise, does it have any properties of its own?
  // Note that this doesn't handle
  // toString and valueOf enumeration bugs in IE < 9
  for (var key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) return false;
  }

  return true;
}


function update(i, keys, object, val){

  if (keys.length <= i)
    return val;
  if (!object)
    object = {};

  object[keys[i]] = {...update(i+1, keys, object[keys[i]] ,val)};

  if (isEmpty(object[keys[i]]))
    delete object[keys[i]];


  return object;
}

export const localStorageReducer = (state = initialState, action) => {
  switch (action.type) {
    case localStorageConstants.SET_KEY: case localStorageConstants.GET_KEY: case localStorageConstants.DET_KEY:
      var keys = action.key.split(".");
      return update(0, keys, {...state}, action.val);
    default:
      return state;
  }
};
