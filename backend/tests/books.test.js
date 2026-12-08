
const request = require('supertest');
const mongoose = require('mongoose');
const os = require('os');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;
let app;
let adminAgent;

jest.setTimeout(120000);

beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret-key';

    mongoServer = await MongoMemoryServer.create({
        binary: {
            version: '7.0.14'
        },
        instance: {
            storageEngine: 'wiredTiger'
        }
    });

    await mongoose.connect(mongoServer.getUri(), {
        serverSelectionTimeoutMS: 30000,
        runtimeAdapters: {
            os
        }
    });

    app = require('../server').app;
});

beforeEach(async () => {
    adminAgent = request.agent(app);

    await adminAgent
        .post('/api/auth/register')
        .send({
            name: 'Admin',
            email: 'admin@test.com',
            password: '123456'
        });
});

afterEach(async () => {
    const collections = mongoose.connection.collections;

    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }
});

afterAll(async () => {
    await mongoose.disconnect();

    if (mongoServer) {
        await mongoServer.stop();
    }
});

describe('Book CRUD API Tests', () => {
    const bookData = {
        bookId: 'BOOK001',
        bookName: 'Java Programming',
        author: 'James Gosling',
        category: 'Programming',
        quantity: 10,
        price: 500
    };

    test('should create a book', async () => {
        const response = await adminAgent
            .post('/api/books')
            .send(bookData);

        expect(response.statusCode).toBe(201);
        expect(response.body.book.bookName).toBe('Java Programming');
    });

    test('should reject missing book details', async () => {
        const response = await adminAgent
            .post('/api/books')
            .send({
                bookName: 'Java Programming'
            });

        expect(response.statusCode).toBe(400);
    });

    test('should return all books', async () => {
        await adminAgent
            .post('/api/books')
            .send(bookData);

        const response = await adminAgent
            .get('/api/books');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBe(1);
    });

    test('should return a single book', async () => {
        const created = await adminAgent
            .post('/api/books')
            .send(bookData);

        const bookId = created.body.book._id;

        const response = await adminAgent
            .get(`/api/books/${bookId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.bookName).toBe('Java Programming');
    });

    test('should return 404 for missing book', async () => {
        const id = new mongoose.Types.ObjectId();

        const response = await adminAgent
            .get(`/api/books/${id}`);

        expect(response.statusCode).toBe(404);
    });

    test('should update a book', async () => {
        const created = await adminAgent
            .post('/api/books')
            .send(bookData);

        const bookId = created.body.book._id;

        const response = await adminAgent
            .put(`/api/books/${bookId}`)
            .send({
                ...bookData,
                bookName: 'Updated Java Book'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.book.bookName).toBe('Updated Java Book');
    });

    test('should return 404 when updating missing book', async () => {
        const id = new mongoose.Types.ObjectId();

        const response = await adminAgent
            .put(`/api/books/${id}`)
            .send(bookData);

        expect(response.statusCode).toBe(404);
    });

    test('should delete a book', async () => {
        const created = await adminAgent
            .post('/api/books')
            .send(bookData);

        const bookId = created.body.book._id;

        const response = await adminAgent
            .delete(`/api/books/${bookId}`);

        expect(response.statusCode).toBe(200);
    });

    test('should return 404 when deleting missing book', async () => {
        const id = new mongoose.Types.ObjectId();

        const response = await adminAgent
            .delete(`/api/books/${id}`);

        expect(response.statusCode).toBe(404);
    });
});
