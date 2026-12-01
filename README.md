# Elasticsearch Product Search Engine

A beginner-friendly, fast Product Search Engine built with **Node.js**, **Express.js**, and **Elasticsearch**. It indexes **90,426 Amazon products** from a Parquet dataset and provides a REST API with relevance scoring and typo-tolerant (fuzzy) search.

---

## Features

- **Bulk Data Indexing:** Reads a `.parquet` dataset using `hyparquet` and indexes 90,426 products into Elasticsearch in batches of 1,000.
- **Multi-Field Search:** Searches across both `title` and `description` simultaneously.
- **Relevance Boosting:** Matches in `title` are given **2x priority (`title^2`)** over `description`.
- **Fuzzy Search (Typo Tolerance):** Automatically handles spelling mistakes (e.g., searching `"blutooth"` returns `"Bluetooth"` products) using `fuzziness: "AUTO"`.
- **Clean Architecture:** Organized into `config`, `routes`, `controllers`, and `services`.

---

## Tech Stack

- **Runtime & Framework:** Node.js (CommonJS), Express.js
- **Search Engine:** Elasticsearch & Kibana (via Docker Compose)
- **Dataset Reader:** `hyparquet` (Parquet file parser)
- **Environment Management:** `dotenv`

---

## Project Structure

```text
elastic-product-serch/
├── data/
│   ├── raw/
│   │   └── train-00000-of-00001.parquet   # Amazon products dataset (90,426 records)
│   └── processed/
├── scripts/
│   ├── inspectDataset.js                  # Inspects parquet fields & sample records
│   ├── createIndex.js                     # Creates 'products_v1' index with mapping
│   └── importProducts.js                  # Bulk indexes all 90,426 products into ES
├── src/
│   ├── config/
│   │   └── elasticsearch.js               # Elasticsearch client connection
│   ├── controllers/
│   │   └── searchController.js            # Handles HTTP req/res & validation
│   ├── routes/
│   │   └── searchRoutes.js                # Defines /api/search endpoint
│   ├── services/
│   │   └── searchService.js               # Core Elasticsearch query logic
│   └── app.js                             # Express server entry point
├── .env                                   # Environment variables (PORT, ES URL)
├── .gitignore
├── docker-compose.yml                     # Runs Elasticsearch & Kibana containers
└── package.json
```
