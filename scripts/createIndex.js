const client = require("../src/config/elasticsearch");

const index = process.env.ELASTICSEARCH_INDEX || "products_v1";

async function createIndex() {
  const exists = await client.indices.exists({ index });

  // Recreate the empty index with correct mapping
  if (exists) {
    await client.indices.delete({ index });
  }

  await client.indices.create({
    index,
    mappings: {
      properties: {
        title: { type: "text" },
        description: { type: "text" },
        main_category: { type: "keyword" },
        average_rating: { type: "float" },
        rating_number: { type: "integer" },
        product_quality_score: { type: "float" },
        // Autocomplete field
        title_suggest: { type: "completion" },
      },
    },
  });
  console.log("Products index created with updated mapping");
}
createIndex().catch(console.error);
