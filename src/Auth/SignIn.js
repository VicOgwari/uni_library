import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";


const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');



  return (
    <div>
      <h1>Sign In</h1>

      {/* Sign in with Custom Credentials */}
      <form>

        <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit">Sign in with Email</button>
        </div>
        
      </form>

      <GoogleLogin
        onSuccess={credentialResponse => {
          const decoded = jwtDecode(credentialResponse.credential);
          console.log(credentialResponse);
          console.log(decoded);
       }} onError={() => {
          console.log('Login Failed');
      }}
      />;
    </div>
  );
};

export default SignIn;
