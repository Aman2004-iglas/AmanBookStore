// ===============================
// 1️⃣ Import required packages
// ===============================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Book = require("./model"); // Our book model

// ===============================
// 2️⃣ Create Express app
// ===============================
const app = express();

// ===============================
// 3️⃣ Middleware setup
// ===============================
app.use(cors()); // Allow frontend requests
app.use(express.json()); // Parse JSON data
app.use(express.urlencoded({ extended: true })); // Parse form data

// ===============================
// 4️⃣ Connect to MongoDB
// ===============================

async function connectDB() {
  try {
    await mongoose.connect("mongodb+srv://amanverma:aman-18072004@cluster0.dydpfp5.mongodb.net/bookstore?retryWrites=true&w=majority&appName=Cluster0");
    console.log("✅ Connected to MongoDB Atlas successfully!");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB Atlas:", error);
  }
}
connectDB();


// ===============================
// 5️⃣ Routes (APIs)
// ===============================

// 🟢 Test route
app.get("/", (req, res) => {
  res.send("Hello from BookStore Backend 👋");
  console.log("✅ '/' route accessed!");
});

// 🟢 Add a new book
app.post("/addBook", async (req, res) => {
  try {
    const { name, author, price, year } = req.body;
    const newBook = new Book({ name, author, price, year });
    const savedBook = await newBook.save();
    console.log("📘 New Book Added:", savedBook);
    res.json({ message: "Book added successfully!", book: savedBook });
  } catch (error) {
    console.error("❌ Error adding book:", error);
    res.status(500).json({ message: "Error adding book", error });
  }
});

// 🟢 Get all books
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.send(books);
  } catch (error) {
    console.error("❌ Error fetching books:", error);
    res.status(500).json({ message: "Error fetching books", error });
  }
});

// 🟡 Update (Edit) book by ID
app.put("/books/:id", async (req, res) => {
  try {
    const bookId = req.params.id; // Get book ID from URL
    const updatedData = req.body; // Get updated data from frontend

    const updatedBook = await Book.findByIdAndUpdate(bookId, updatedData, {
      new: true, // Return the updated book instead of old one
    });

    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found!" });
    }

    console.log("✏️ Book Updated:", updatedBook);
    res.json({ message: "Book updated successfully!", book: updatedBook });
  } catch (error) {
    console.error("❌ Error updating book:", error);
    res.status(500).json({ message: "Error updating book", error });
  }
});

// 🔴 Delete book by ID
app.delete("/books/:id", async (req, res) => {
  try {
    const bookId = req.params.id; // Get book ID from URL

    const deletedBook = await Book.findByIdAndDelete(bookId);

    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found!" });
    }

    console.log("🗑️ Book Deleted:", deletedBook);
    res.json({ message: "Book deleted successfully!" });
  } catch (error) {
    console.error("❌ Error deleting book:", error);
    res.status(500).json({ message: "Error deleting book", error });
  }
});

// ===============================
// 6️⃣ Start the server
// ===============================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
