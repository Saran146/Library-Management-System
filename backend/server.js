
require('dotenv').config();

const express = require('express');
const http = require('http');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const { Server } = require('socket.io');

const connectDB = require('./config/db');
const User = require('./models/User');
const logger = require('./config/logger');

const errorMiddleware = require('./middleware/errorMiddleware');

const bookRoutes = require('./routes/bookRoutes');
const studentRoutes = require('./routes/studentRoutes');
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');
const issueRoutes = require('./routes/issueRoutes');

const app = express();
const server = http.createServer(app);

// Express middleware
app.use(helmet());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Socket.io setup
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        credentials: true
    }
});

app.set('io', io);

// Socket authentication
io.use((socket, next) => {
    cookieParser()(socket.request, {}, async (error) => {
        try {
            if (error) {
                return next(new Error('Cookie parsing failed'));
            }

            const token = socket.request.cookies?.token;

            if (!token) {
                return next(new Error('Authentication required'));
            }

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            const user = await User.findById(decoded.id)
                .select('-password');

            if (!user) {
                return next(new Error('User not found'));
            }

            socket.data.user = user;
            next();

        } catch (error) {
            next(new Error('Invalid or expired authentication token'));
        }
    });
});

// Socket connection
io.on('connection', (socket) => {
    const user = socket.data.user;

    socket.join('workspace');

    logger.info('User connected to workspace', {
        userId: user._id.toString(),
        userName: user.name
    });

    console.log(`${user.name} connected to workspace`);

    socket.on('chat:send', (data) => {
        try {
            const rawMessage = typeof data === 'string'
                ? data
                : data?.message;

            const message = String(rawMessage ?? '').trim();

            if (!message) {
                return socket.emit('chat:error', {
                    message: 'Message cannot be empty'
                });
            }

            const chatMessage = {
                userId: user._id.toString(),
                userName: user.name,
                message,
                createdAt: new Date()
            };

            io.to('workspace').emit('chat:message', chatMessage);

            logger.info('Workspace chat message sent', {
                userId: user._id.toString(),
                userName: user.name
            });

        } catch (error) {
            logger.error('Chat message error', {
                error: error.message
            });

            socket.emit('chat:error', {
                message: 'Unable to send message'
            });
        }
    });

    socket.on('disconnect', () => {
        logger.info('User disconnected from workspace', {
            userId: user._id.toString(),
            userName: user.name
        });

        console.log(`${user.name} disconnected`);
    });
});

// API routes
app.get('/', (req, res) => {
    res.send('Library Management Backend is Running!');
});

app.use('/api/books', bookRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/issues', issueRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

// Start server only when running this file directly
if (require.main === module) {
    connectDB()
        .then(() => {
            server.listen(PORT, () => {
                logger.info(`Server running on port ${PORT}`);
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch((error) => {
            logger.error('Server startup failed', {
                error: error.message
            });

            console.error('Server startup failed:', error);
        });
}

// Export for Jest and Supertest
module.exports = { app, server, io };
