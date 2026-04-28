const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(process.cwd(), 'users.json');

// GET all users
router.get('/', async (req, res) => {
    try {
        if (!fs.existsSync(usersFilePath)) {
            return res.status(200).json([]);
        }

        const data = await fs.promises.readFile(usersFilePath, 'utf-8');
        const users = data ? JSON.parse(data) : [];

        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({
            message: 'Error fetching users'
        });
    }
});

router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({
            message: 'username, email and password are required'
        });
    }

    try {
        let users = [];

        if (fs.existsSync(usersFilePath)) {
            const data = await fs.promises.readFile(usersFilePath, 'utf-8');
            users = data ? JSON.parse(data) : [];
        }

        const existingUser = users.find((u) => u.email === email);
        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: users.length + 1,
            username,
            email,
            password: hashedPassword
        };

        users.push(newUser);
        await fs.promises.writeFile(usersFilePath, JSON.stringify(users, null, 2));

        return res.status(201).json({
            message: 'User created successfully'
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error creating user'
        });
    }
});


//login route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'email and password are required'
        });
    }

    try {
        if (!fs.existsSync(usersFilePath)) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const data = await fs.promises.readFile(usersFilePath, 'utf-8');
        const users = data ? JSON.parse(data) : [];
        const user = users.find((u) => u.email === email);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid credentials'
            });
        }

        return res.status(200).json({
            message: 'login successful',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error logging in'
        });
    }
});

module.exports = router;
