const client = require("../config/elasticsearch"); // local: ES client

const INDEX_NAME = "products_v1"; // target index

async function searchProducts(query) {
  const result = await client.search({
    index: INDEX_NAME,
    size: 10, // top 10 results
    query: {
      multi_match: {
        query, // user ka search word
        fields: ["title^2", "description"], // title ko 2x priority
        fuzziness: "AUTO", // spelling mistakes allow karo
      },
    },
  });
  return result.hits.hits.map((hit) => ({
    id: hit._id, // ES document id
    score: hit._score, // relevance score
    ...hit._source, // product fields
  }));
}

module.exports = { searchProducts }; // controller ke liye export
