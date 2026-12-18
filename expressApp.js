import express from "express";

const app = express();
const PORT = 5000;

// Logging middleware: logs every incoming request, including invalid JSON requests.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

// Initial menu data (Part A uses a JavaScript array, not MongoDB).
let dishes = [
  { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
  { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 }
];

// Q1: HTML responses.
app.get("/", (req, res) => {
  res.status(200).type("html").send(`
    <!DOCTYPE html>
    <html><head><title>Campus Canteen</title></head>
    <body>
      <h1>Welcome to ABES Campus Canteen</h1>
      <p>Fresh food, happy mood!</p>
      <p>Explore our menu at <a href="/dishes">/dishes</a>.</p>
    </body></html>
  `);
});

app.get("/timings", (req, res) => {
  res.status(200).type("html").send(`
    <!DOCTYPE html>
    <html><head><title>Canteen Timings</title></head>
    <body>
      <h1>ABES Campus Canteen</h1>
      <p>Serving hours: Monday to Saturday, 8:00 AM to 8:00 PM</p>
    </body></html>
  `);
});

// Q2: Get all dishes or filter by category.
app.get("/dishes", (req, res) => {
  const { category } = req.query;
  const result = category
    ? dishes.filter(dish => dish.category.toLowerCase() === String(category).toLowerCase())
    : dishes;
  res.status(200).json(result);
});

// Q2: Get one dish by its route parameter.
app.get("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const dish = dishes.find(item => item.id === id);

  if (!dish) {
    return res.status(404).json({ message: "Dish not found" });
  }
  res.status(200).json(dish);
});

// Q3: Add a new dish.
app.post("/dishes", (req, res) => {
  const { id, name, cuisine, category, price, quantityAvailable } = req.body ?? {};
  if (
    id === undefined || !name || !cuisine || !category ||
    price === undefined || quantityAvailable === undefined ||
    typeof price !== "number" || !Number.isFinite(price) || price <= 0 ||
    typeof quantityAvailable !== "number" || !Number.isFinite(quantityAvailable) ||
    quantityAvailable < 0
  ) {
    return res.status(400).json({ message: "All fields are required; price must be a positive number and quantity must be non-negative" });
  }

  if (dishes.some(item => item.id === Number(id))) {
    return res.status(409).json({ message: "Dish id already exists" });
  }

  const newDish = {
    id: Number(id), name, cuisine, category, price, quantityAvailable
  };
  dishes.push(newDish);
  res.status(201).json({ message: "Dish added successfully", dish: newDish });
});

// Q3: Update a dish without changing its id.
app.put("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const { id: ignoredId, ...updates } = req.body ?? {};
  dishes[index] = { ...dishes[index], ...updates, id };
  res.status(200).json({ message: "Dish updated successfully", dish: dishes[index] });
});

// Q3: Delete a dish.
app.delete("/dishes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = dishes.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Dish not found" });
  }

  const deletedDish = dishes.splice(index, 1)[0];
  res.status(200).json({ message: "Dish deleted successfully", dish: deletedDish });
});

// Q4: Unknown routes.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4: Error handler (invalid JSON -> 400; other errors -> 500).
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
