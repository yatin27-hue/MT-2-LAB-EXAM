// PART B: Run these commands in mongosh, in the given order.
// Select the database.
use("libraryDB");

// Initial setup: run this insertMany() only once for a fresh database.
// If you need to reset the practical, first run: db.books.drop()
db.books.insertMany([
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
  },
  {
    id: 4,
    title: "MongoDB Guide",
    author: "N. Verma",
    category: "Database",
    price: 700,
    availableCopies: 1
  },
  {
    id: 5,
    title: "Indian History",
    author: "P. Das",
    category: "History",
    price: 300,
    availableCopies: 4
  },
  {
    id: 6,
    title: "World Atlas",
    author: "M. Ali",
    category: "Reference",
    price: 800,
    availableCopies: 0
  }
]);

// Q5. Insert the new arrival, then display all Programming books.
db.books.insertOne({
  id: 7,
  title: "JavaScript Essentials",
  author: "K. Roy",
  category: "Programming",
  price: 500,
  availableCopies: 2
});

db.books.find({ category: "Programming" });

// Q6. Display title and price for prices from 400 to 650 (inclusive).
db.books.find(
  { price: { $gte: 400, $lte: 650 } },
  { _id: 0, title: 1, price: 1 }
);

// Q7. Database and History books with copies available, highest price first.
db.books.find({
  category: { $in: ["Database", "History"] },
  availableCopies: { $gte: 1 }
}).sort({ price: -1 });

// Q8. Increase every Programming book's price by 50.
db.books.updateMany(
  { category: "Programming" },
  { $inc: { price: 50 } }
);

// Add bestseller to book id 1 without duplicating the tag.
db.books.updateOne(
  { id: 1 },
  { $addToSet: { tags: "bestseller" } }
);

// Q9. One bulkWrite() call, operations in the specified order.
db.books.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        title: "Web Development Basics",
        author: "P. Mehta",
        category: "Programming",
        price: 550,
        availableCopies: 3
      }
    }
  },
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { availableCopies: -1 } }
    }
  },
  {
    updateOne: {
      filter: { id: 20 },
      update: {
        $set: { price: 350 },
        $setOnInsert: {
          id: 20,
          title: "New Library Record",
          author: "Library Admin",
          category: "General",
          availableCopies: 1
        }
      },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { availableCopies: 0 }
    }
  }
]);

// Optional: view the final collection.
db.books.find().sort({ id: 1 });
