const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5125;

// ============================================================
// DATA
// ============================================================

// The Laman Hijau plant nursery: 30 plants of four types.
// `sunlight` is what the plant needs; `price` is in Malaysian ringgit (RM).
const plants = [
  // ---- Indoor ----
  {
    id: 1,
    name: "Snake Plant",
    type: "Indoor",
    sunlight: "Shade",
    price: 25.0,
  },
  { id: 2, name: "Peace Lily", type: "Indoor", sunlight: "Shade", price: 32.0 },
  {
    id: 3,
    name: "Golden Pothos",
    type: "Indoor",
    sunlight: "Partial shade",
    price: 18.0,
  },
  {
    id: 4,
    name: "Monstera",
    type: "Indoor",
    sunlight: "Partial shade",
    price: 65.0,
  },
  { id: 5, name: "ZZ Plant", type: "Indoor", sunlight: "Shade", price: 38.0 },
  {
    id: 6,
    name: "Rubber Plant",
    type: "Indoor",
    sunlight: "Partial shade",
    price: 45.0,
  },
  {
    id: 7,
    name: "Areca Palm",
    type: "Indoor",
    sunlight: "Partial shade",
    price: 55.0,
  },
  {
    id: 8,
    name: "Chinese Evergreen",
    type: "Indoor",
    sunlight: "Shade",
    price: 28.0,
  },
  {
    id: 9,
    name: "Parlour Palm",
    type: "Indoor",
    sunlight: "Shade",
    price: 35.0,
  },

  // ---- Outdoor ----
  {
    id: 10,
    name: "Bougainvillea",
    type: "Outdoor",
    sunlight: "Full sun",
    price: 22.0,
  },
  {
    id: 11,
    name: "Hibiscus",
    type: "Outdoor",
    sunlight: "Full sun",
    price: 18.0,
  },
  {
    id: 12,
    name: "Frangipani",
    type: "Outdoor",
    sunlight: "Full sun",
    price: 48.0,
  },
  { id: 13, name: "Ixora", type: "Outdoor", sunlight: "Full sun", price: 15.0 },
  {
    id: 14,
    name: "Heliconia",
    type: "Outdoor",
    sunlight: "Partial shade",
    price: 30.0,
  },
  {
    id: 15,
    name: "Bird of Paradise",
    type: "Outdoor",
    sunlight: "Full sun",
    price: 75.0,
  },
  {
    id: 16,
    name: "Fishtail Palm",
    type: "Outdoor",
    sunlight: "Partial shade",
    price: 60.0,
  },
  {
    id: 17,
    name: "Dendrobium Orchid",
    type: "Outdoor",
    sunlight: "Partial shade",
    price: 40.0,
  },

  // ---- Herb ----
  {
    id: 18,
    name: "Thai Basil",
    type: "Herb",
    sunlight: "Full sun",
    price: 6.0,
  },
  {
    id: 19,
    name: "Curry Leaf",
    type: "Herb",
    sunlight: "Full sun",
    price: 12.0,
  },
  {
    id: 20,
    name: "Pandan",
    type: "Herb",
    sunlight: "Partial shade",
    price: 8.0,
  },
  {
    id: 21,
    name: "Lemongrass",
    type: "Herb",
    sunlight: "Full sun",
    price: 7.0,
  },
  { id: 22, name: "Mint", type: "Herb", sunlight: "Partial shade", price: 6.5 },
  {
    id: 23,
    name: "Kaffir Lime",
    type: "Herb",
    sunlight: "Full sun",
    price: 25.0,
  },
  { id: 24, name: "Ulam Raja", type: "Herb", sunlight: "Full sun", price: 9.0 },

  // ---- Succulent ----
  {
    id: 25,
    name: "Aloe Vera",
    type: "Succulent",
    sunlight: "Full sun",
    price: 12.0,
  },
  {
    id: 26,
    name: "Jade Plant",
    type: "Succulent",
    sunlight: "Full sun",
    price: 20.0,
  },
  {
    id: 27,
    name: "Echeveria",
    type: "Succulent",
    sunlight: "Full sun",
    price: 10.0,
  },
  {
    id: 28,
    name: "Haworthia",
    type: "Succulent",
    sunlight: "Partial shade",
    price: 14.0,
  },
  {
    id: 29,
    name: "Burro's Tail",
    type: "Succulent",
    sunlight: "Partial shade",
    price: 22.0,
  },
  {
    id: 30,
    name: "String of Pearls",
    type: "Succulent",
    sunlight: "Partial shade",
    price: 24.0,
  },
];

// ============================================================
// ENDPOINT
// ============================================================

// GET /plants
// Query params (all optional, and all combinable in one request):
//   search : matches the plant name - case-insensitive, partial
//   type   : filter by type ("Indoor", "Outdoor", "Herb" or "Succulent") - case-insensitive
//   page   : page number, default 1
//   limit  : plants per page, default 5
// Search and the filter are applied first, then pagination, so `total` and
// `totalPages` count only the plants that match.
app.get("/plants", (req, res) => {
  let results = [...plants];
  const { search, type, sunlight } = req.query;

  if (search) {
    const term = search.toLowerCase();
    results = results.filter((plant) =>
      plant.name.toLowerCase().includes(term),
    );
  }

  if (type) {
    results = results.filter(
      (plant) => plant.type.toLowerCase() === type.toLowerCase(),
    );
  }

  // sunglight filter logic (second filter)
  if (sunlight) {
    results = results.filter(
      (plant) => plant.sunlight.toLowerCase() === sunlight.toLowerCase(),
    );
  }

  // sort backend logic(new added)
  const { sort } = req.query;
  if (sort === "name") {
    results.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "price") {
    results.sort((a, b) => a.price - b.price);
  }

  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 5;
  const start = (page - 1) * limit;

  res.json({
    page,
    limit,
    total: results.length,
    totalPages: Math.ceil(results.length / limit),
    data: results.slice(start, start + limit),
  });
});

app.listen(PORT, (error) => {
  if (error) {
    console.error(`Could not start the API on port ${PORT}: ${error.message}`);
    process.exit(1);
  }
  console.log(`Laman Hijau API running on http://localhost:${PORT}`);
});
