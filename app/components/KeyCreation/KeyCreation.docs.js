import KeyCreation from './KeyCreation';
import { getRandomStr } from '../../NonReduxServices/Random';
import PropTypes from 'prop-types';
import { Key } from '../../Models/Key';

KeyCreation.propTypes = {
  name: PropTypes.string,
  privateKey: PropTypes.string,
  passphrase: PropTypes.string,
  id : PropTypes.string.isRequired,
  onChange : PropTypes.func(PropTypes.instanceOf(Key))
};
