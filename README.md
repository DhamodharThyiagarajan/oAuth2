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


## 🖥️ Frontend Integration (React Example)

Use Google Identity Services to handle login and send the ID token to your backend:

```jsx
import axios from "axios";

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

```


## 🔑 Backend Example

### 1. Verify Token

```js
const { OAuth2Client } = require("google-auth-library");
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

app.post("/auth/google", async (req, res) => {
  try {
    const { tokenId } = req.body;
    const ticket = await googleClient.verifyIdToken({
      idToken: tokenId,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    let user = await User.findOne({ googleId: payload.sub });

    if (!user) {
      user = await User.create({
        name: payload.name,
        email: payload.email,
        googleId: payload.sub,
        picture: payload.picture,
      });
    }

    res.json(user);
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
});

```



