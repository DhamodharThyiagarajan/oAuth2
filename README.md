# Google OAuth2 Authentication in Node.js

An implementation of **Google OAuth2** authentication using Node.js, Express, and MongoDB.  
This project demonstrates how to integrate Google Sign‑In, verify tokens on the backend, and persist user data securely.

---

## 🚀 Features
- Google Sign‑In integration (frontend)
- Token verification using `google-auth-library`
- User persistence in MongoDB
- Secure secret management with `.env`
- CORS setup for frontend ↔ backend communication

---

## 📦 Installation
Clone the repo and install dependencies:

## bash
- git clone https://github.com/DhamodharThiyagarajan/oAuth2.git
- cd oAuth2
- npm install


##⚙️ Setup
- Env
- PORT=5000
- MONGO_URI=your_mongodb_connection_string
- GOOGLE_CLIENT_ID=your_google_client_id


## 🖥️ Frontend Example
Use Google Identity Services to get the credential:

js
const handleLoginSuccess = async (credentialResponse) => {
  try {
    const tokenId = credentialResponse.credential;

    const res = await axios.post("http://localhost:5000/auth/google", {
      tokenId,
    });

    console.log("User from backend:", res.data);
    setUser(res.data);
  } catch (err) {
    console.error("Login failed:", err);
  }
};
