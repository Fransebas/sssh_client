import React, { Dispatch } from 'react';


export interface DispatchableComponentInterface extends ComponentInterface{
  dispatch?: Dispatch<any>;
}

export interface ComponentInterface {
  children ?: JSX.Element | string | JSX.Element[];
  style?: React.CSSProperties;
  key?: string;
}

export interface CommandModel {
  Cmnd : string;
}

export type CommandType = string;
