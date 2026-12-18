import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

// Part A: In-memory book collection (no database used here).
let books = [
  {
    id: 1,
    title: "Node.js Basics",
    author: "A. Sharma",
    category: "Programming",
    price: 450,
    availableCopies: 3
  },
  {
    id: 2,
    title: "Express in Action",
    author: "R. Khan",
    category: "Programming",
    price: 600,
    availableCopies: 0
  },
  {
    id: 3,
    title: "Database Design",
    author: "S. Iyer",
    category: "Database",
    price: 550,
    availableCopies: 5
  }
];

const requiredFields = [
  "id",
  "title",
  "author",
  "category",
  "price",
  "availableCopies"
];

function isValidBook(book) {
  return (
    book &&
    requiredFields.every(
      (field) =>
        book[field] !== undefined &&
        book[field] !== null &&
        book[field] !== ""
    ) &&
    Number.isInteger(Number(book.id)) &&
    Number(book.id) > 0 &&
    Number.isFinite(Number(book.price)) &&
    Number(book.price) > 0 &&
    Number.isInteger(Number(book.availableCopies)) &&
    Number(book.availableCopies) >= 0
  );
}

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>College Library</title></head>
      <body>
        <h1>Welcome to the College Library</h1>
        <p>Manage and explore our book collection.</p>
        <a href="/about">About the Library</a>
      </body>
    </html>
  `);
});

app.get("/about", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head><title>About Library</title></head>
      <body>
        <h1>About Our Library</h1>
        <p>Library Name: College Library</p>
        <p>Opening Hours: Monday to Saturday, 9:00 AM to 5:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

app.get("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json(book);
});

// Q3. Add a book
app.post("/books", (req, res) => {
  const newBook = req.body;

  if (!isValidBook(newBook)) {
    return res.status(400).json({
      message:
        "All book fields are required. Price must be positive and availableCopies must be a non-negative integer."
    });
  }

  const normalizedBook = {
    id: Number(newBook.id),
    title: String(newBook.title),
    author: String(newBook.author),
    category: String(newBook.category),
    price: Number(newBook.price),
    availableCopies: Number(newBook.availableCopies)
  };

  if (books.some((book) => book.id === normalizedBook.id)) {
    return res.status(409).json({ message: "Book ID already exists" });
  }

  books.push(normalizedBook);
  return res.status(201).json({
    message: "Book added successfully",
    book: normalizedBook
  });
});

// Q3. Update book details; the URL ID is retained even if body contains an ID.
app.put("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const bookIndex = books.findIndex((item) => item.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const updates = { ...req.body };
  delete updates.id;

  const updatedBook = { ...books[bookIndex], ...updates, id: bookId };

  if (
    !isValidBook(updatedBook) ||
    (updates.price !== undefined && Number(updates.price) <= 0)
  ) {
    return res.status(400).json({ message: "Invalid book details" });
  }

  updatedBook.price = Number(updatedBook.price);
  updatedBook.availableCopies = Number(updatedBook.availableCopies);
  books[bookIndex] = updatedBook;

  return res.status(200).json({
    message: "Book updated successfully",
    book: updatedBook
  });
});

// Q3. Delete a book
app.delete("/books/:id", (req, res) => {
  const bookId = Number(req.params.id);
  const bookIndex = books.findIndex((item) => item.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];
  return res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook
  });
});

// Q4. Unknown route response
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4. Error-handling middleware (must be after routes).
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
