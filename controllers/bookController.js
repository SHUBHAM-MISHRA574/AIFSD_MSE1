const Book = require("../models/Book");

// Create Book
const createBook = async (req, res) => {
  try {

    const book = new Book(req.body);

    const savedBook = await book.save();

    res.status(201).json(savedBook);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }
};

// Get All Books
const getBooks = async (req, res) => {
  try {

    const books = await Book.find();

    res.status(200).json(books);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

// Get Book By ID
const getBookById = async (req, res) => {
  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.status(200).json(book);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

// Update Book
const updateBook = async (req, res) => {
  try {

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(book);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

// Delete Book
const deleteBook = async (req, res) => {
  try {

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Book deleted" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

// Search Book
const searchBook = async (req, res) => {
  try {

    const books = await Book.find({
      title: { $regex: req.query.title, $options: "i" }
    });

    res.status(200).json(books);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

module.exports = {
  createBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  searchBook
};