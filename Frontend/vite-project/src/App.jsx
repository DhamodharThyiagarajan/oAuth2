import React, { useState } from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import axios from "axios";

function App() {
  const [user, setUser] = useState(null); // state to hold user info

  const handleLoginSuccess = async (credentialResponse) => {
    try {
      const tokenId = credentialResponse.credential;

      // Send tokenId to backend
      const res = await axios.post("http://localhost:5000/auth/google", {
        tokenId,
      });

      console.log("User from backend:", res.data);
      setUser(res.data); // save user info in state
    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div>
        <h1>Google Sign-In Demo</h1>
        {user ? (
          <h2>Welcome, {user.name} !!</h2> // show name after login
        ) : (
          <GoogleLogin
            onSuccess={handleLoginSuccess}
            onError={() => {
              console.log("Login Failed");
            }}
          />
        )}
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
