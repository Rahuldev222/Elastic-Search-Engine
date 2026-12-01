const express = require("express"); // npm: Express framework
const { handleSearch } = require("../controllers/searchController"); // local: search controller

const router = express.Router(); // mini router banao

router.get("/search", handleSearch); // GET /api/search -> handleSearch

module.exports = router; // app.js ke liye export
