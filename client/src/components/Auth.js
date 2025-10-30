import React from 'react';

const Auth = () => {
  return (
    <div className="auth-page">
      <h2>Welcome to Image Search</h2>
      <p>Please log in to continue</p>
      {/* These links directly hit your backend auth routes */}
      <a href="http://localhost:5000/api/auth/google">Login with Google</a>
      <a href="http://localhost:5000/api/auth/facebook">Login with Facebook</a>
      <a href="http://localhost:5000/api/auth/github">Login with GitHub</a>
    </div>
  );
};

export default Auth;