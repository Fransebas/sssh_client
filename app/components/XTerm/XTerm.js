import * as React from 'react';
import { Terminal } from 'xterm';
import className from 'classnames';
import './XTerm.css';
import * as fit from 'xterm/lib/addons/fit/fit';
import { connect } from 'react-redux';
import '../../../node_modules/xterm/dist/xterm.css';
import ResizeObserver from 'react-resize-observer';

import terminal from '../../Services/Terminal'

import { sshClient } from '../../Services/utils';


class XTerm extends React.Component {
  xterm;
  container;

  constructor(props, context) {
    super(props, context);
    this.state = {
      isFocused: false
    };
  }

  applyAddon(addon) {
    Terminal.applyAddon(addon);
  }


  componentDidMount() {
    sshClient.openChannel('terminal', (data) => {
      //console.log("terminal input ", data);
      this.write(data);
    });

    sshClient.openChannel("terminal.resize", () => {});

    if (this.props.addons) {
      this.props.addons.forEach(s => {
        const addon = require(`xterm/dist/addons/${s}/${s}.js`);
        Terminal.applyAddon(addon);
      });
    }
    this.xterm = new Terminal(this.props.options);
    this.xterm.on('resize', (e) => {
      this.onResize()
    });
    Terminal.applyAddon(fit);

    this.xterm.open(this.container);

    this.xterm.on('focus', this.focusChanged.bind(this, true));
    this.xterm.on('blur', this.focusChanged.bind(this, false));

    fit.fit(this.xterm);
    this.xterm.on('data', this.onInput);
    if (this.props.onContextMenu) {
      this.xterm.element.addEventListener('contextmenu', this.onContextMenu.bind(this));
    }
    if (this.props.onInput) {
      this.xterm.on('data', this.onInput);
    }
    if (this.props.value) {
      this.xterm.write(this.props.value);
    }
    this.onResize()
  }

  componentWillUnmount() {
    // is there a lighter-weight way to remove the cm instance?
    if (this.xterm) {
      this.xterm.destroy();
      this.xterm = null;
    }
  }

  // componentWillReceiveProps(nextProps) {
  //     if (nextProps.hasOwnProperty('value')) {
  //         this.setState({ value.value });
  //     }
  // }

  shouldComponentUpdate(nextProps, nextState) {
    const { dispatch } = this.props;
    if (nextProps.command) {
      this.onInput(nextProps.command);
      dispatch(terminal.actions.erase());
      return false;
    }
    if (nextProps.resize !== this.props.resize){
      this.onResize();
      return false;
    }
    if (nextProps.hasOwnProperty('value') && nextProps.value != this.props.value) {
      if (this.xterm) {
        this.xterm.clear();
        setTimeout(() => {
          this.xterm.write(nextProps.value);
        }, 0);
      }
    }
    return false;
  }

  getTerminal() {
    return this.xterm;
  }

  write(data) {
    this.xterm && this.xterm.write(data);
  }

  writeln(data) {
    this.xterm && this.xterm.writeln(data);
  }

  focus() {
    if (this.xterm) {
      this.xterm.focus();
    }
  }

  focusChanged(focused) {
    this.setState({
      isFocused: focused
    });
    this.props.onFocusChange && this.props.onFocusChange(focused);
  }

  onInput = data => {
    if (sshClient.isConnected)
      sshClient.sendInChannel('terminal', data);
    this.props.onInput && this.props.onInput(data);
  };

  onResize() {
    // Send a socket message here of a resize
    if (this.xterm) {
      this.xterm && sshClient.sendRequest('terminal.resize', JSON.stringify({
        X: this.container.clientWidth,
        Y: this.container.clientHeight,
        Cols: this.xterm.cols,
        Rows: this.xterm.rows
      }));
      this.xterm.fit();
      this.xterm.resize(Math.round(this.xterm.cols), Math.round(this.xterm.rows));
    }
  }

  setOption(key, value) {
    this.xterm && this.xterm.setOption(key, value);
  }

  refresh() {
    this.xterm && this.xterm.refresh(0, this.xterm.rows - 1);
  }

  onContextMenu(e) {
    this.props.onContextMenu && this.props.onContextMenu(e);
  }

  render() {
    const terminalClassName = 'myTerminal';
    return (
      <React.Fragment>
        <div id={terminalClassName} ref={ref => (this.container = ref)} className={terminalClassName}>
          <ResizeObserver onResize={() => this.onResize()}> </ResizeObserver>
        </div>
      </React.Fragment>

    );
  }
}

function mapStateToProps(state) {
  return {
    ...state.terminal
  };
}

export default connect(mapStateToProps)(XTerm);

export { Terminal, XTerm };
