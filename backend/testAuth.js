const axios = require("axios");

(async () => {
  try {
    const signup = await axios.post(
      "http://localhost:8080/signup",
      { name: "Test User", email: "test@example.com", password: "pass123" },
      { withCredentials: true },
    );
    console.log("signup success", signup.status, signup.data);
  } catch (e) {
    console.error("signup error", e.response ? e.response.data : e.message);
  }

  try {
    const login = await axios.post(
      "http://localhost:8080/login",
      { email: "test@example.com", password: "pass123" },
      { withCredentials: true },
    );
    console.log("login success", login.status, login.data);
  } catch (e) {
    console.error("login error", e.response ? e.response.data : e.message);
  }
})();
