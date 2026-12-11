
const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary');

// Create Book
const createBook = async (req, res) => {
    try {
        const {
            bookId,
            bookName,
            author,
            category,
            quantity,
            price
        } = req.body;

        if (!bookId || !bookName || !author || !category ||
            quantity === undefined || price === undefined) {
            return res.status(400).json({
                message: 'Please provide all book details.'
            });
        }

        const existingBook = await Book.findOne({ bookId });

        if (existingBook) {
            return res.status(400).json({
                message: 'Book ID already exists.'
            });
        }

        const book = await Book.create({
            bookId,
            bookName,
            author,
            category,
            quantity,
            price
        });

        res.status(201).json({
            message: 'Book created successfully.',
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get All Books
const getBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Single Book
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Book
const updateBook = async (req, res) => {
    try {
        const {
            bookId,
            bookName,
            author,
            category,
            quantity,
            price
        } = req.body;

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            {
                bookId,
                bookName,
                author,
                category,
                quantity,
                price
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        res.status(200).json({
            message: 'Book updated successfully.',
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete Book
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully.'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Upload Book Cover to Cloudinary
const uploadBookCover = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: 'Please select a cover image.'
            });
        }

        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: 'Book not found.'
            });
        }

        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: 'library-book-covers',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            stream.end(req.file.buffer);
        });

        book.coverImageUrl = uploadResult.secure_url;
        await book.save();

        res.status(200).json({
            message: 'Book cover uploaded successfully.',
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    uploadBookCover
};
