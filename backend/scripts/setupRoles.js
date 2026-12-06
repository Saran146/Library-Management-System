
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');

const setupRoles = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Connected');

        // Set existing users without a role as members
        await User.updateMany(
            { role: { $exists: false } },
            { $set: { role: 'member' } }
        );

        // Find the selected admin account
        const admin = await User.findOne({
            email: 'saran@gmail.com'
        });

        if (!admin) {
            console.log('Admin account not found.');
            console.log('Please register saran@gmail.com first.');
            return;
        }

        // Promote the selected account to admin
        admin.role = 'admin';
        await admin.save();

        console.log('Admin role assigned successfully!');
        console.log('Admin Email:', admin.email);
        console.log('Admin Role:', admin.role);

    } catch (error) {
        console.error('Role setup failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

setupRoles();