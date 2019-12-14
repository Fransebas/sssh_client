import PropTypes from 'prop-types';
import { Server } from '../../Models/Server';
import { ServerCreator } from './ServerCreator';

ServerCreator.propTypes = {
  id : PropTypes.string,
  name : PropTypes.string,
  host : PropTypes.string,
  port : PropTypes.number,
  username : PropTypes.string,
  password : PropTypes.string,
  keyid : PropTypes.string,
  onChange : PropTypes.func(PropTypes.instanceOf(Server)),
};
