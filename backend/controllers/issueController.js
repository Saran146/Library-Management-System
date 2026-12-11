
const Issue = require('../models/Issue');
const Book = require('../models/Book');
const User = require('../models/User');

const FINE_PER_DAY = 5;

const getIndiaDateKey = (date) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(date);

    const year = parts.find(part => part.type === 'year').value;
    const month = parts.find(part => part.type === 'month').value;
    const day = parts.find(part => part.type === 'day').value;

    return Date.UTC(Number(year), Number(month) - 1, Number(day));
};

// Issue Book - Admin only
const issueBook = async (req, res, next) => {
    try {
        const { bookId, memberId, dueDate } = req.body;

        if (!bookId || !memberId || !dueDate) {
            return res.status(400).json({
                message: 'Book, member and due date are required'
            });
        }

        const parsedDueDate = new Date(dueDate);

        if (Number.isNaN(parsedDueDate.getTime()) || parsedDueDate <= new Date()) {
            return res.status(400).json({
                message: 'Due date must be a valid future date'
            });
        }

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const member = await User.findById(memberId);

        if (!member || member.role !== 'member') {
            return res.status(404).json({ message: 'Member not found' });
        }

        if (book.quantity < 1) {
            return res.status(400).json({ message: 'Book is not available' });
        }

        book.quantity -= 1;
        await book.save();

        const issue = await Issue.create({
            book: book._id,
            member: member._id,
            dueDate: parsedDueDate
        });

        const populatedIssue = await Issue.findById(issue._id)
            .populate('book', 'bookId bookName author price')
            .populate('member', 'name email');

        res.status(201).json({
            message: 'Book issued successfully',
            issue: populatedIssue
        });
    } catch (error) {
        next(error);
    }
};

// Get All Issues - Admin only
const getAllIssues = async (req, res, next) => {
    try {
        const issues = await Issue.find()
            .populate('book', 'bookId bookName author price')
            .populate('member', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json(issues);
    } catch (error) {
        next(error);
    }
};

// Get My Issued Books - Member
const getMyIssues = async (req, res, next) => {
    try {
        const issues = await Issue.find({
            member: req.user._id
        })
            .populate('book', 'bookId bookName author coverImageUrl price')
            .sort({ createdAt: -1 });

        res.status(200).json(issues);
    } catch (error) {
        next(error);
    }
};

// Return Book - Admin only
const returnBook = async (req, res, next) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: 'Issue record not found'
            });
        }

        if (issue.status === 'returned') {
            return res.status(400).json({
                message: 'Book has already been returned'
            });
        }

        const book = await Book.findById(issue.book);

        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }

        const returnDate = new Date();

        const dueDateKey = getIndiaDateKey(issue.dueDate);
        const returnDateKey = getIndiaDateKey(returnDate);

        const lateDays = Math.max(
            0,
            Math.floor((returnDateKey - dueDateKey) / (24 * 60 * 60 * 1000))
        );

        const fineAmount = lateDays * FINE_PER_DAY;

        issue.status = 'returned';
        issue.returnDate = returnDate;
        issue.fineAmount = fineAmount;

        await issue.save();

        book.quantity += 1;
        await book.save();

        const populatedIssue = await Issue.findById(issue._id)
            .populate('book', 'bookId bookName author price')
            .populate('member', 'name email');

        res.status(200).json({
            message: 'Book returned successfully',
            issue: populatedIssue,
            fineAmount,
            lateDays
        });
    } catch (error) {
        next(error);
    }
};

// Mark Fine as Paid - Admin only
const markFinePaid = async (req, res, next) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: 'Issue record not found'
            });
        }

        if (issue.status !== 'returned') {
            return res.status(400).json({
                message: 'Book must be returned before fine payment'
            });
        }

        if (issue.fineAmount <= 0) {
            return res.status(400).json({
                message: 'No fine payment is required'
            });
        }

        if (issue.paymentStatus === 'paid') {
            return res.status(400).json({
                message: 'Fine has already been paid'
            });
        }

        issue.paymentStatus = 'paid';
        await issue.save();

        const populatedIssue = await Issue.findById(issue._id)
            .populate('book', 'bookId bookName author price')
            .populate('member', 'name email');

        res.status(200).json({
            message: 'Fine marked as paid successfully',
            issue: populatedIssue
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    issueBook,
    getAllIssues,
    getMyIssues,
    returnBook,
    markFinePaid
};
