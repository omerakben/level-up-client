import Loading from '@/components/Loading';
import NavBar from '@/components/NavBar';
import RegisterForm from '@/components/RegisterForm';
import SignIn from '@/components/SignIn';
import { useAuth } from '@/utils/context/authContext';
import PropTypes from 'prop-types';

function ViewDirectorBasedOnUserAuthStatus({ children }) {
  const { user, userLoading, updateUser } = useAuth();

  // if user state is null, then show loader
  if (userLoading) {
    return <Loading />;
  }

  // what the user should see if they are logged in
  if (user) {
    // If the user object exists but user.valid is false, show RegisterForm
    // Assumes checkUser returns { valid: false } for new users needing registration
    // and returns user data (which wouldn't have 'valid' or would have user.id) for existing users.
    if (user.valid === false) {
      return (
        <>
          <NavBar /> {/* NavBar might still be useful here */}
          <div className="container">
            <RegisterForm user={user} updateUser={updateUser} />
          </div>
        </>
      );
    }
    // Otherwise, if user is valid (or doesn't have a 'valid' property, implying old structure or already registered)
    return (
      <>
        <NavBar />
        <div className="container">{children}</div>
      </>
    );
  }

  return <SignIn />;
}

export default ViewDirectorBasedOnUserAuthStatus;

ViewDirectorBasedOnUserAuthStatus.propTypes = {
  children: PropTypes.node.isRequired,
};
