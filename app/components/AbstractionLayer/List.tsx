import React, { Component } from 'react';
import { connect } from 'react-redux';
import { VariableSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import { Theme } from '../../Themes/Themes';

const Row = (elements : any) => ({ index, style }) => {
  return ( <div style={style}> { elements[index] } </div> );
};


const parentDiv = {
  width: '100%',
  height: '100%'
};

// This list is for you to be able to make long lists,
// You need to provide the sizes of the elements
export class FastList extends React.Component<any, any> {
  divElement;

  constructor(props) {
    super(props);

    this.state = {
      height: 1
    };
  }

  componentDidMount() {
    const height = this.divElement.clientHeight;
    this.setState({ height });
  }

  render() {
    const { elements = [], elementSize } = this.props;
    const { height } = this.state;

    let getSize = elementSize;
    if (typeof elementSize == "number")
      getSize = () => elementSize;


    console.log('this.state.height', this.state.height);

    console.log('elements', elements);
    console.log('elements.length',elements.length);
    elements.forEach(e => {
      //console.log(e);

      //console.log(typeof e);
      if (e.ref)
        console.log('height', e.ref.current.offsetHeight);
    });
    return (
      <div style={parentDiv} ref={(divElement) => {
        this.divElement = divElement;
      }}>
        <VariableSizeList
          itemCount={elements.length}
          height={height}
          itemSize={getSize}>
          {Row(elements)}
        </VariableSizeList>
      </div>
    );
  }
}
