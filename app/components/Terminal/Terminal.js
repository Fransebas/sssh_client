import React, { Component } from 'react';
import { connect } from 'react-redux';

const inlineStyles = {
    backgroundColor : "#000000",
    color: 'white',
};

class Terminal extends Component {

    componentDidMount() {

    }

    componentDidUpdate(prevProps) {

    }


    render() {


        return (
            <div style={inlineStyles}>
                abc
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        state
    };
}

export default connect(mapStateToProps)(Terminal);