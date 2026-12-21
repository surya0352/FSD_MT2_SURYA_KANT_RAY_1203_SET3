const express = require("express");
const app = express();

let books = [];

// Q1: seed
app.get("/seed", (req, res) => {
  books = [
    { title: "Java", author: "James Gosling", category: "Programming", price: 300, available: true },
    { title: "Python", author: "Guido", category: "Programming", price: 400, available: true },
    { title: "Atomic Habits", author: "James Clear", category: "Self-Help", price: 350, available: false },
    { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: 250, available: true },
    { title: "Sapiens", author: "Yuval Harari", category: "History", price: 480, available: true },
  ];
  res.send("Books inserted");
});

app.get("/books", (req, res) => {
  const search = (req.query.search || "").toLowerCase();
  const category = (req.query.category || "").toLowerCase();
  const maxPrice = Number(req.query.maxPrice);

  // Q2 + Q3: search and filters
  let result = books.filter(
    (b) =>
      (b.title.toLowerCase().includes(search) ||
        b.author.toLowerCase().includes(search)) &&
      (!category || b.category.toLowerCase() === category) &&
      (!maxPrice || b.price <= maxPrice)
  );

  // Q4: pagination
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 2;
  const data = result.slice((page - 1) * limit, page * limit);

  // Q5: totals
  res.json({
    totalRecords: result.length,
    totalPages: Math.ceil(result.length / limit),
    page,
    data,
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));




//run URL

//http://localhost:3000/books	-> All books, page 1, 2 per page
//http://localhost:3000/books?search=james ->	Books where title or author contains "james" (case-insensitive)
//http://localhost:3000/books?search=PYTHON ->	Same result as python
//http://localhost:3000/books?category=programming ->	Only Programming books
//http://localhost:3000/books?maxPrice=350 ->	Books priced 350 or less
//http://localhost:3000/books?category=programming&maxPrice=350 ->	Filters combined
//http://localhost:3000/books?page=2&limit=2 ->  Second page, 2 books per page