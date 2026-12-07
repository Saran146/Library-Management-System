
import React, { useEffect, useState } from 'react';
import socket from '../services/socket';

function ActivityFeed() {
    const [activities, setActivities] = useState([]);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        console.log('ActivityFeed mounted');
        console.log('Connecting Socket.IO...');

        const handleConnect = () => {
            console.log('Socket Connected:', socket.id);
            setConnected(true);
        };

        const handleDisconnect = (reason) => {
            console.log('Socket Disconnected:', reason);
            setConnected(false);
        };

        const handleError = (error) => {
            console.log('Socket Connection Error:', error.message);
        };

        const handleActivity = (activity) => {
            console.log('New Activity Received:', activity);
            setActivities(previous => [activity, ...previous].slice(0, 20));
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);
        socket.on('connect_error', handleError);
        socket.on('activity:new', handleActivity);

        socket.connect();

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
            socket.off('connect_error', handleError);
            socket.off('activity:new', handleActivity);
            socket.disconnect();
        };
    }, []);

    return (
        <div className="bg-white rounded-xl shadow-sm border p-5">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">
                    Live Workspace Activity
                </h2>

                <span className={connected ? 'text-green-600' : 'text-red-500'}>
                    {connected ? '● Connected' : '● Disconnected'}
                </span>
            </div>

            {activities.length === 0 ? (
                <p className="text-sm text-gray-500">
                    No recent activities.
                </p>
            ) : (
                activities.map((activity, index) => (
                    <div key={index} className="border-b py-3">
                        <p className="text-sm font-medium">
                            {activity.description}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                            {activity.userName} · {new Date(activity.createdAt).toLocaleString()}
                        </p>
                    </div>
                ))
            )}
        </div>
    );
}

export default ActivityFeed;
