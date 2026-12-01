const path = require("path");

async function inspectDataset() {
  // Load hyparquet (ES Module)
  const { asyncBufferFromFile, parquetReadObjects } = await import("hyparquet");

  const filePath = path.join(
    __dirname,
    "../data/raw/train-00000-of-00001.parquet",
  );

  console.log("Reading Amazon dataset...");

  const file = await asyncBufferFromFile(filePath);

  // Read first 3 products only
  const products = await parquetReadObjects({
    file,
    rowStart: 0,
    rowEnd: 3,
  });

  console.log("\nTotal sample products:", products.length);

  console.log("\nAvailable fields:");
  console.log(Object.keys(products[0]));

  console.log("\nSample products:");
  console.dir(products, { depth: 4 });
}

inspectDataset().catch((error) => {
  console.error("Dataset inspection failed:", error);
});
