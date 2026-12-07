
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

// Make Socket.io available to controllers
app.set('io', io);

// JWT authentication for Socket.io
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

    // Notification chat
    socket.on('chat:send', (data) => {
        try {
            const message = String(data?.message || '').trim();

            if (!message || message.length > 1000) {
                return socket.emit('chat:error', {
                    message: 'Message must contain 1 to 1000 characters'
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

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

// Start server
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
