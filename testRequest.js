const axios = require("axios");

axios
  .post(
    "http://localhost:8080/signup",
    { name: "Test User", email: "test@example.com", password: "pass123" },
    { withCredentials: true },
  )
  .then((r) => console.log("status", r.status, r.data))
  .catch((e) =>
    console.error("error", e.response ? e.response.data : e.message),
  );
