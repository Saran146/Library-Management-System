import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', {
    withCredentials: true,
    autoConnect: false
});

socket.on('connect', () => {
    console.log('Socket Connected:', socket.id);
});

socket.on('disconnect', (reason) => {
    console.log('Socket Disconnected:', reason);
});

socket.on('connect_error', (error) => {
    console.log('Socket Error:', error.message);
});

socket.on('activity:new', (activity) => {
    console.log('New Activity:', activity);
});

export default socket;