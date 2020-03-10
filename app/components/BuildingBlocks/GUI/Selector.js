import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Subtitle } from './Subtitle';

const inline = {
  display: 'inline'
};

const divStyle = {
  padding: '10px'
};

export function Selector({ tags, values, onChange, children, selectedIndex }) {

  var optinos = [<option value=""> None </option>];
  for (let i = 0; i < values.length; i++) {
  	if (i === selectedIndex){
  		console.log("Here!!!!")
	    optinos.push(<option selected="selected" value={i}> {tags[i]} </option>);
    } else {
	    optinos.push(<option value={i}> {tags[i]} </option>);
    }
  }

  return (
    <div style={divStyle}>
      <Subtitle style={inline}> {children}: </Subtitle>
      <select style={inline} name={name} onChange={(e) => {
        if (e.target.value === '') {
          onChange(null);
        } else {
          var i = +e.target.value;
          onChange({ value: values[i], i: i });
        }
      }}>
        {optinos}
      </select>
    </div>
  );
} 
