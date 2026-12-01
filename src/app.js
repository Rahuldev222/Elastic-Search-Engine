require("dotenv").config(); // npm: .env variables load karo
const express = require("express"); // npm: Express framework
const searchRoutes = require("./routes/searchRoutes"); // local: search routes

const app = express(); // Express app banao
const PORT = process.env.PORT || 3000; // .env ka PORT ya default 3000

app.use(express.json()); // JSON request body parse karo
app.use("/api", searchRoutes); // /api/search route connect karo

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`); // server start message
});
