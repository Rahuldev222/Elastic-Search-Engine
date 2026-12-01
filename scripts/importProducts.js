const path = require("path"); // built-in: safe file path
const { asyncBufferFromFile, parquetReadObjects } = require("hyparquet"); // npm: read parquet
const client = require("../src/config/elasticsearch"); // local: ES client

const DATASET_PATH = path.join(
  __dirname,
  "../data/raw/train-00000-of-00001.parquet",
); // dataset path
const INDEX_NAME = "products_v1"; // target index
const BATCH_SIZE = 1000; // 1 baar mein 1000 docs

async function importProducts() {
  const file = await asyncBufferFromFile(DATASET_PATH); // open parquet file
  const products = await parquetReadObjects({ file }); // read all rows
  console.log("Total records:", products.length);

  for (let i = 0; i < products.length; i += BATCH_SIZE) {
    const batch = products.slice(i, i + BATCH_SIZE); // 1000 products ka tukda
    const operations = batch.flatMap((doc) => [
      { index: { _index: INDEX_NAME } },
      doc,
    ]); // bulk format
    const res = await client.bulk({ operations }); // ES mein bhejo
    if (res.errors) console.error("Batch error at:", i);
    console.log(
      `Indexed ${Math.min(i + BATCH_SIZE, products.length)} / ${products.length}`,
    );
  }
  console.log("Bulk indexing completed!");
}

importProducts().catch((err) => console.error("Import failed:", err)); // catch errors
