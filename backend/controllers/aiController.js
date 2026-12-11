const Book = require('../models/Book');
const Issue = require('../models/Issue');
const User = require('../models/User');

// Get current date in Indian timezone
const getIndiaDateKey = (date) => {
    const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).formatToParts(date);

    const values = {};

    for (const part of parts) {
        if (part.type !== 'literal') {
            values[part.type] = part.value;
        }
    }

    return `${values.year}-${values.month}-${values.day}`;
};


// Get live library data from MongoDB
const getLiveLibraryData = async (user) => {
    const books = await Book.find().lean();

    const totalBooks = books.reduce(
        (total, book) => total + (Number(book.quantity) || 0),
        0
    );

    const availableBooks = books.reduce(
        (total, book) => total + (Number(book.availableQuantity) || 0),
        0
    );

    const totalMembers = await User.countDocuments({
        role: 'member'
    });

    // IMPORTANT: Issue schema uses "member", not "user"
    const issues = await Issue.find()
        .populate('book', 'title author category')
        .populate('member', 'name email')
        .lean();

    const today = getIndiaDateKey(new Date());

    const activeIssues = issues.filter(
        issue => issue.status === 'issued'
    );

    const overdueIssues = activeIssues.filter(issue => {
        if (!issue.dueDate) return false;

        return getIndiaDateKey(new Date(issue.dueDate)) < today;
    });

    const totalFine = issues.reduce(
        (total, issue) => total + (Number(issue.fineAmount) || 0),
        0
    );

    const pendingFine = issues
        .filter(issue => issue.paymentStatus === 'pending')
        .reduce(
            (total, issue) => total + (Number(issue.fineAmount) || 0),
            0
        );

    // Get logged-in member's issues
    let myIssues = [];

    if (user && user.role === 'member') {
        myIssues = issues.filter(issue => {
            const memberId = issue.member?._id?.toString();

            return memberId === user._id?.toString();
        });
    }

    return {
        books,
        issues,
        totalBooks,
        availableBooks,
        totalMembers,
        totalIssued: activeIssues.length,
        overdueCount: overdueIssues.length,
        totalFine,
        pendingFine,
        activeIssues,
        overdueIssues,
        myIssues
    };
};


// Empty data if database query fails
const getEmptyLibraryData = () => {
    return {
        books: [],
        issues: [],
        totalBooks: 0,
        availableBooks: 0,
        totalMembers: 0,
        totalIssued: 0,
        overdueCount: 0,
        totalFine: 0,
        pendingFine: 0,
        activeIssues: [],
        overdueIssues: [],
        myIssues: []
    };
};


// Fallback answer when Gemini is unavailable
const getFallbackAnswer = (question, data, user) => {
    const q = question.toLowerCase();

    if (/^(hi|hello|hey|hii|hai)\b/.test(q)) {
        return 'Hello! Welcome to the Library Assistant. I can help you with books, availability, borrowing, returns, fines and library information. What would you like to know?';
    }

    if (q.includes('thank')) {
        return 'You are welcome! Feel free to ask me anything about the library.';
    }

    if (
        q.includes('help') ||
        q.includes('what can you do')
    ) {
        return 'I can help you check total books, available books, issued books, overdue books, fines, book categories, borrowing details and library information.';
    }

    if (
        q.includes('total book') ||
        q.includes('how many book') ||
        q.includes('number of book')
    ) {
        return `Our library currently has ${data.totalBooks} books in total.`;
    }

    if (
        q.includes('available book') ||
        q.includes('books available') ||
        q.includes('availability')
    ) {
        return `Currently, ${data.availableBooks} books are available in the library.`;
    }

    if (
        q.includes('issued book') ||
        q.includes('borrowed book') ||
        q.includes('how many issued')
    ) {
        return `Currently, ${data.totalIssued} books are issued to members.`;
    }

    if (
        q.includes('overdue') ||
        q.includes('late return')
    ) {
        return `There are currently ${data.overdueCount} overdue book issues. Please return overdue books as soon as possible.`;
    }

    if (
        q.includes('fine') ||
        q.includes('penalty')
    ) {
        return `The total recorded fine amount is ₹${data.totalFine}. Pending fine amount is ₹${data.pendingFine}.`;
    }

    if (
        q.includes('my book') ||
        q.includes('my issue') ||
        q.includes('my borrowed') ||
        q.includes('books i borrowed')
    ) {
        if (user?.role !== 'member') {
            return 'Please log in as a member to check your borrowed books.';
        }

        if (data.myIssues.length === 0) {
            return 'You currently have no book issue records.';
        }

        const myActiveIssues = data.myIssues.filter(
            issue => issue.status === 'issued'
        );

        if (myActiveIssues.length === 0) {
            return 'You do not have any currently issued books.';
        }

        const bookList = myActiveIssues.map(issue => {
            const title = issue.book?.title || 'Unknown Book';

            const dueDate = issue.dueDate
                ? new Date(issue.dueDate).toLocaleDateString('en-IN')
                : 'Not available';

            return `${title} (Due date: ${dueDate})`;
        }).join('\n');

        return `Your currently issued books:\n${bookList}`;
    }

    if (
        q.includes('category') ||
        q.includes('categories')
    ) {
        const categories = [
            ...new Set(
                data.books
                    .map(book => book.category)
                    .filter(Boolean)
            )
        ];

        if (categories.length === 0) {
            return 'No book categories are currently available.';
        }

        return `Available book categories:\n${categories.join(', ')}`;
    }

    if (
        q.includes('recommend') ||
        q.includes('suggest book') ||
        q.includes('which book')
    ) {
        const available = data.books.filter(
            book => Number(book.availableQuantity) > 0
        );

        if (available.length === 0) {
            return 'Currently, there are no available books to recommend.';
        }

        const recommendations = available
            .slice(0, 5)
            .map(book => book.title)
            .join('\n');

        return `Here are some available books you can explore:\n${recommendations}`;
    }

    if (
        q.includes('return book') ||
        q.includes('how to return')
    ) {
        return 'To return a book, visit the library and hand over the borrowed book to the librarian. Make sure to return it before the due date to avoid fines.';
    }

    if (
        q.includes('borrow') ||
        q.includes('issue book') ||
        q.includes('how to get book')
    ) {
        return 'To borrow a book, log in to your member account, find an available book and request it. The librarian can help you complete the issue process.';
    }

    if (
        q.includes('member') ||
        q.includes('membership')
    ) {
        return `Our library currently has ${data.totalMembers} registered members. Contact the librarian for membership-related assistance.`;
    }

    if (
        q.includes('admin') ||
        q.includes('statistics') ||
        q.includes('dashboard') ||
        q.includes('library report')
    ) {
        if (user?.role !== 'admin') {
            return 'Library statistics are available to administrators. I can still help you with general book and borrowing information.';
        }

        return `Library Statistics:\n\nTotal Books: ${data.totalBooks}\nAvailable Books: ${data.availableBooks}\nIssued Books: ${data.totalIssued}\nTotal Members: ${data.totalMembers}\nOverdue Issues: ${data.overdueCount}\nTotal Fine: ₹${data.totalFine}\nPending Fine: ₹${data.pendingFine}`;
    }

    if (
        q.includes('study') ||
        q.includes('exam') ||
        q.includes('study tips')
    ) {
        return 'Here are some study tips: Create a daily study schedule, read regularly, take short breaks, revise important topics and practise previous question papers.';
    }

    return 'I am your Library Assistant. You can ask me about available books, total books, borrowed books, overdue books, fines, book categories and library services. Please ask a specific library-related question.';
};


// Main AI controller
const summarizeTask = async (req, res) => {
    try {
        const { taskDescription } = req.body || {};

        if (!taskDescription || !taskDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a question.'
            });
        }

        const user = req.user;

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User authentication required.'
            });
        }

        let libraryData;

        try {
            libraryData = await getLiveLibraryData(user);
        } catch (dbError) {
            console.error('Library Data Error:', dbError);

            libraryData = getEmptyLibraryData();
        }

        let answer = null;

        // Try Gemini AI
        if (process.env.GEMINI_API_KEY) {
            try {
                const { GoogleGenAI } = await import('@google/genai');

                const ai = new GoogleGenAI({
                    apiKey: process.env.GEMINI_API_KEY
                });

                const prompt = `
You are a helpful Library Management System AI Assistant.

Answer the user's question clearly and politely.

User role: ${user.role || 'member'}

Live Library Information:
Total Books: ${libraryData.totalBooks}
Available Books: ${libraryData.availableBooks}
Issued Books: ${libraryData.totalIssued}
Total Members: ${libraryData.totalMembers}
Overdue Books: ${libraryData.overdueCount}
Total Fine: ₹${libraryData.totalFine}
Pending Fine: ₹${libraryData.pendingFine}

User's currently issued books:
${libraryData.myIssues.map(issue =>
    `${issue.book?.title || 'Unknown Book'} - Due Date: ${
        issue.dueDate
            ? new Date(issue.dueDate).toLocaleDateString('en-IN')
            : 'Not available'
    }`
).join('\n') || 'No issued books'}

Available books:
${libraryData.books
    .filter(book => Number(book.availableQuantity) > 0)
    .slice(0, 15)
    .map(book => `${book.title} - ${book.author || 'Unknown Author'}`)
    .join('\n') || 'No available books'}

Important:
- Use the live library information when answering library questions.
- Do not invent book names or statistics.
- If information is unavailable, clearly say so.
- Keep answers simple and easy to understand.
- Do not expose private information about other members.

User Question: ${taskDescription}

Answer:
`;

                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt
                });

                answer = response.text;

            } catch (geminiError) {
                console.error('Gemini AI Error:', geminiError);
            }
        }

        // Use fallback if Gemini is unavailable
        if (!answer || !answer.trim()) {
            answer = getFallbackAnswer(
                taskDescription,
                libraryData,
                user
            );
        }

        return res.status(200).json({
            success: true,
            message: 'AI response generated successfully',
            summary: answer
        });

    } catch (error) {
        console.error('AI Controller Error:', error);

        return res.status(500).json({
            success: false,
            message: error.message,
            stack: process.env.NODE_ENV === 'development'
                ? error.stack
                : undefined
        });
    }
};


module.exports = {
    summarizeTask
};