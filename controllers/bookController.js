const Book = require("../models/Book");
const mongoose = require("mongoose");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// @route   POST /api/books
// @access  Protected
const createBook = async (req, res) => {
  try {
    const { title, author, genre, price, inStock } = req.body;

    const book = await Book.create({ title, author, genre, price, inStock });

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: book,
    });
  } catch (error) {
    console.error("Create book error:", error.message);
    res.status(500).json({ success: false, message: "Server error while creating book" });
  }
};

// @route   GET /api/books
// @access  Public
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books,
    });
  } catch (error) {
    console.error("Get all books error:", error.message);
    res.status(500).json({ success: false, message: "Server error while fetching books" });
  }
};

// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, data: book });
  } catch (error) {
    console.error("Get book error:", error.message);
    res.status(500).json({ success: false, message: "Server error while fetching book" });
  }
};

// @route   PUT /api/books/:id
// @access  Protected
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }

    const allowedFields = ["title", "author", "genre", "price", "inStock"];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: "No valid fields provided for update" });
    }

    const book = await Book.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, message: "Book updated successfully", data: book });
  } catch (error) {
    console.error("Update book error:", error.message);
    res.status(500).json({ success: false, message: "Server error while updating book" });
  }
};

// @route   DELETE /api/books/:id
// @access  Protected
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid book ID format" });
    }

    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      return res.status(404).json({ success: false, message: "Book not found" });
    }

    res.status(200).json({ success: true, message: "Book deleted successfully" });
  } catch (error) {
    console.error("Delete book error:", error.message);
    res.status(500).json({ success: false, message: "Server error while deleting book" });
  }
};

module.exports = { createBook, getAllBooks, getBookById, updateBook, deleteBook };
