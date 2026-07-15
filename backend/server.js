const express = require("express");
const cors = require("cors");
const products = require("./data");

const app = express();
app.use(cors());
app.use(express.json());

// GET /api/products?categories=Electronics,Apparel&minPrice=0&maxPrice=500&minRating=1&sort=price_asc
app.get("/api/products", (req, res) => {
  const { categories, minPrice, maxPrice, minRating, sort } = req.query;

  const selectedCategories = categories ? categories.split(",").map(c => c.trim()).filter(Boolean) : [];
  const min = minPrice !== undefined ? parseFloat(minPrice) : null;
  const max = maxPrice !== undefined ? parseFloat(maxPrice) : null;
  const rating = minRating !== undefined ? parseFloat(minRating) : null;

  let result = products.filter(p => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
    if (min !== null && p.price < min) return false;
    if (max !== null && p.price > max) return false;
    if (rating !== null && p.rating < rating) return false;
    return true;
  });

  if (sort === "price_asc")  result.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") result.sort((a, b) => b.price - a.price);
  if (sort === "rating_desc") result.sort((a, b) => b.rating - a.rating);

  res.json(result);
});

// Price bounds for slider init
app.get("/api/price-range", (_req, res) => {
  const prices = products.map(p => p.price);
  res.json({ min: Math.min(...prices), max: Math.max(...prices) });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
