// Run this file in mongosh using: load("canteen.mongodb.js")
// Part B runs independently from the Express server.

db = db.getSiblingDB("canteenDB");

// SETUP: Run this setup only once on a fresh database.
// If you need to reset the practical data, run: db.dishes.drop() before this insertMany.
db.dishes.insertMany([
  { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
  { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
  { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 },
  { id: 4, name: "Idli Sambar", cuisine: "South Indian", category: "Breakfast", price: 60, quantityAvailable: 10 },
  { id: 5, name: "Cold Coffee", cuisine: "Cafe", category: "Beverages", price: 70, quantityAvailable: 25 },
  { id: 6, name: "Chole Bhature", cuisine: "Indian", category: "Main Course", price: 110, quantityAvailable: 0 }
]);

// Q5. Insert Veg Sandwich, then display all Snacks dishes.
db.dishes.insertOne({
  id: 7, name: "Veg Sandwich", cuisine: "Western",
  category: "Snacks", price: 65, quantityAvailable: 30
});
print("Q5 - All Snacks dishes:");
db.dishes.find({ category: "Snacks" }).forEach(printjson);

// Q6. Display name and price for prices between 70 and 110 (inclusive).
print("Q6 - Dishes priced from 70 to 110:");
db.dishes.find(
  { price: { $gte: 70, $lte: 110 } },
  { _id: 0, name: 1, price: 1 }
).forEach(printjson);

// Q7. Breakfast and Beverages with stock > 0, sorted by price ascending.
print("Q7 - Available morning items:");
db.dishes.find({
  category: { $in: ["Breakfast", "Beverages"] },
  quantityAvailable: { $gt: 0 }
}).sort({ price: 1 }).forEach(printjson);

// Q8. Increase every Snacks price by 10; add tag to dish id 3 without duplicates.
db.dishes.updateMany(
  { category: "Snacks" },
  { $inc: { price: 10 } }
);
db.dishes.updateOne(
  { id: 3 },
  { $addToSet: { tags: "chef-special" } }
);
print("Q8 - Updated dishes:");
db.dishes.find().forEach(printjson);

// Q9. Ordered bulkWrite: insert id 8, reduce dish 5 stock, upsert dish 15, delete zero-stock dishes.
db.dishes.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8, name: "Samosa", cuisine: "Indian",
        category: "Snacks", price: 30, quantityAvailable: 40
      }
    }
  },
  {
    updateOne: {
      filter: { id: 5 },
      update: { $inc: { quantityAvailable: -5 } }
    }
  },
  {
    updateOne: {
      filter: { id: 15 },
      update: { $set: { id: 15, name: "Special Thali", cuisine: "Indian", category: "Main Course", price: 99, quantityAvailable: 10 } },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { quantityAvailable: 0 }
    }
  }
], { ordered: true });

print("Q9 - Final dishes after bulkWrite:");
db.dishes.find().forEach(printjson);
