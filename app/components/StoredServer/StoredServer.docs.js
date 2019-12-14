import { StoredServer } from './StoredServer';
import PropTypes from 'prop-types';
import { Server } from '../../Models/Server';

StoredServer.propTypes = {
  name : PropTypes.string.isRequired,
  host : PropTypes.string.isRequired,
  port : PropTypes.number,
  username : PropTypes.string.isRequired,
  password : PropTypes.string,
  keyid : PropTypes.string,
  onEdit : PropTypes.func(PropTypes.instanceOf(Server)),
};
