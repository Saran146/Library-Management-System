
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

async function resetAdminPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const user = await User.findOne({
            email: 'saran@gmail.com'
        });

        if (!user) {
            console.log('Admin account not found.');
            return;
        }

        const readline = require('readline');

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        rl.question('Enter your new password: ', async (password) => {
            if (password.length < 6) {
                console.log('Password must contain at least 6 characters.');
                rl.close();
                await mongoose.disconnect();
                return;
            }

            user.password = await bcrypt.hash(password, 10);
            await user.save();

            console.log('Admin password updated successfully!');
            rl.close();
            await mongoose.disconnect();
        });

    } catch (error) {
        console.log('Error:', error.message);
        await mongoose.disconnect();
    }
}

resetAdminPassword();
