import type { Dispatch as ReduxDispatch, Store as ReduxStore } from 'redux';

export type Action = {
  +type: string
};

// export type GetState = () => counterStateType;

export type Dispatch = ReduxDispatch<Action>;

// This came in the boilerplate, Not sure what goes in Any
export type Store = ReduxStore<any, Action>;
