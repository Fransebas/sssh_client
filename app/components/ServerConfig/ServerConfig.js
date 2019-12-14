import React, { Component } from 'react';
import { connect } from 'react-redux';

import { Container, Section, Bar } from 'react-simple-resizer';
import { Subtitle } from '../GUI/Subtitle';
import ChevronRight from '@material-ui/core/SvgIcon/SvgIcon';
import { Theme } from '../../Themes/Themes';
import { SelectableItem } from '../GUI/SelectableItem';
import { Title } from '../GUI/Title';
import GlobalVariables from '../GlobalVariables/GlobalVariables';

const barStyle = {
  background: Theme.detailsColor,
  cursor: 'col-resize'
};

const styleFull = {
  height: '100%',
  width: '100%'
};

export class ServerConfig extends Component {

  constructor(props) {
    super(props);
    this.state = {
      type : "global_variables"
    }
  }

  onGlobalClicks(){

  }


  render(){
    const {  } = this.props;
    const { type } = this.state;

    var sectionDom = <GlobalVariables>  </GlobalVariables>;
    if (type === "global_variables"){
      sectionDom = <GlobalVariables>  </GlobalVariables>;
    }

    return (
      <div >
        <Title> Configuration  </Title>
        <Container style={{
          height: '100%',
          overflow : "scroll",
          maxHeight : "100%",
          position : "relative"
        }}>
          <Section defaultSize={200}>
            <SelectableItem onClick={() => this.onGlobalClicks()}>
              <Subtitle> Global Variables </Subtitle>
              <ChevronRight htmlColor={Theme.plugin.color} fontSize="small"> </ChevronRight>
            </SelectableItem>
          </Section>

          <Bar size={3} style={barStyle}/>

          <Section>
            {sectionDom}
          </Section>
        </Container>
      </div>
    );
  }

}


function mapStateToProps(state) {
  return {
    ...state
  };
}

export default connect(mapStateToProps)(ServerConfig);
