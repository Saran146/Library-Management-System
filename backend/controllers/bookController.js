
const Book = require('../models/Book');
const cloudinary = require('../config/cloudinary');

// Allow only valid book fields
const sanitizeBook = (data) => ({
    bookId: String(data.bookId || '').trim(),
    bookName: String(data.bookName || '').trim(),
    author: String(data.author || '').trim(),
    category: String(data.category || '').trim(),
    quantity: Number(data.quantity),
    price: Number(data.price)
});

// Create Book
const createBook = async (req, res, next) => {
    try {
        const cleanData = sanitizeBook(req.body);
        const book = await Book.create(cleanData);
        res.status(201).json(book);
    } catch (error) {
        next(error);
    }
};

// Get All Books
const getBooks = async (req, res, next) => {
    try {
        const books = await Book.find();
        res.status(200).json(books);
    } catch (error) {
        next(error);
    }
};

// Get Single Book
const getBookById = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
};

// Update Book
const updateBook = async (req, res, next) => {
    try {
        const cleanData = sanitizeBook(req.body);

        const book = await Book.findByIdAndUpdate(
            req.params.id,
            cleanData,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json(book);
    } catch (error) {
        next(error);
    }
};

// Delete Book
const deleteBook = async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        next(error);
    }
};

// Upload Book Cover Image
const uploadBookCover = async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select an image'
            });
        }

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: 'library_book_covers',
                resource_type: 'image'
            },
            async (error, result) => {
                if (error) {
                    console.error('Cloudinary Upload Error:', error);
                    return next(error);
                }

                try {
                    book.coverImageUrl = result.secure_url;
                    await book.save();

                    return res.status(200).json({
                        success: true,
                        message: 'Book cover uploaded successfully',
                        coverImageUrl: result.secure_url,
                        book
                    });
                } catch (err) {
                    next(err);
                }
            }
        );

        uploadStream.end(req.file.buffer);

    } catch (error) {
        next(error);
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
