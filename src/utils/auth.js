import { signOut as firebaseSignOut, getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import clientCredentials from './client'; // Changed to default import

const checkUser = (uid) =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/checkuser`, {
      method: 'POST',
      body: JSON.stringify({ uid }),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    })
      .then((resp) => resolve(resp.json()))
      .catch(reject);
  });

const registerUser = (userInfo) =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/register`, {
      method: 'POST',
      body: JSON.stringify(userInfo),
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    })
      .then((resp) => resolve(resp.json()))
      .catch(reject);
  });

const auth = getAuth(); // Get the auth instance

const signIn = () => {
  const provider = new GoogleAuthProvider();
  signInWithPopup(auth, provider); // Use the new signInWithPopup
};

const signOut = () => {
  firebaseSignOut(auth); // Use the new signOut
};

export { checkUser, registerUser, signIn, signOut };
