
const request = require('supertest');
const mongoose = require('mongoose');
const os = require('os');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;
let app;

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

describe('Auth API Tests', () => {
    test('should register first user as admin', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Admin',
                email: 'admin@test.com',
                password: '123456'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.user.role).toBe('admin');
    });

    test('should register second user as member', async () => {
        await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Admin',
                email: 'admin@test.com',
                password: '123456'
            });

        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Member',
                email: 'member@test.com',
                password: '123456'
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.user.role).toBe('member');
    });

    test('should reject registration with missing fields', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test'
            });

        expect(response.statusCode).toBe(400);
    });

    test('should reject password shorter than 6 characters', async () => {
        const response = await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test',
                email: 'test@test.com',
                password: '123'
            });

        expect(response.statusCode).toBe(400);
    });

    test('should reject duplicate email', async () => {
        const user = {
            name: 'Test',
            email: 'test@test.com',
            password: '123456'
        };

        await request(app)
            .post('/api/auth/register')
            .send(user);

        const response = await request(app)
            .post('/api/auth/register')
            .send(user);

        expect(response.statusCode).toBe(409);
    });

    test('should login with valid credentials', async () => {
        await request(app)
            .post('/api/auth/register')
            .send({
                name: 'Test',
                email: 'test@test.com',
                password: '123456'
            });

        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@test.com',
                password: '123456'
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Login successful');
    });

    test('should reject invalid login credentials', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'wrong@test.com',
                password: 'wrong123'
            });

        expect(response.statusCode).toBe(401);
    });

    test('should reject login with missing fields', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'test@test.com'
            });

        expect(response.statusCode).toBe(400);
    });

    test('should logout successfully', async () => {
        const response = await request(app)
            .post('/api/auth/logout');

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Logout successful');
    });
});
