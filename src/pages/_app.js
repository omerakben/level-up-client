// src/pages/_app.js
import 'bootstrap/dist/css/bootstrap.min.css';
import PropTypes from 'prop-types';
import { AuthProvider } from '../utils/context/authContext';

function AppContext({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

export default AppContext;

AppContext.propTypes = {
  Component: PropTypes.elementType.isRequired, // Changed from PropTypes.shape()
  pageProps: PropTypes.oneOfType([PropTypes.object, PropTypes.array]).isRequired, // Changed from PropTypes.arrayOf() to allow object or array
};
