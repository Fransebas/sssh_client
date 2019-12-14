import { Server } from './Server';
import PropTypes from 'prop-types';

Server.propTypes = {
  name : PropTypes.string.isRequired,
  host : PropTypes.string.isRequired,
  username : PropTypes.string.isRequired,
  password : PropTypes.string,
  id : PropTypes.string,
}
