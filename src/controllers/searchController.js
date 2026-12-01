// Controller ka kaam hota hai user ki HTTP request lena, query check karna, service ko call karna, aur JSON response bhejna.

const { searchProducts } = require("../services/searchService"); // local: search logic

async function handleSearch(req, res) {
  try {
    const q = req.query.q?.trim(); // URL se ?q=... nikalo
    if (!q) {
      return res.status(400).json({ error: "Query parameter 'q' is required" }); // missing query
    }
    const products = await searchProducts(q); // ES se search karo
    res.json({ count: products.length, results: products }); // clean JSON bhejo
  } catch (error) {
    console.error("Search error:", error); // terminal mein error dikhao
    res.status(500).json({ error: "Search failed" }); // server error response
  }
}

module.exports = { handleSearch }; // route ke liye export
