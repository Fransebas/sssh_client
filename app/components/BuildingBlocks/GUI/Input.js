import React from 'react';
import { Subtitle } from './Subtitle';

const inline = {
  display : "inline"
};

const divStyle = {
  padding : "10px"
};

export function Input({ name, value, type, onChange, children, sep = ":" }) {

  if (type === "textarea"){
    return (
      <div style={divStyle}>
        <Subtitle >{children}{sep} </Subtitle>
        <textarea value={value} onChange={(e) =>{
          var val = {};
          val[name] = e.target.value;
          onChange(val)
        }}>
        </textarea>
      </div>
    );
  }

  return (
    <div style={divStyle}>
      <Subtitle style={inline} >{children}{sep} </Subtitle>
      <input style={inline} type={type} value={value} onChange={(e) =>{
        var val = {};
        val[name] = e.target.value;
        onChange(val)
      }}/>
    </div>
  );

}
