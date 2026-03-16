import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';


const router = express.Router();
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '15d',
    });
}



router.post('/register', async(req, res) => {
    // Registration logic here
    try {
        const { username, email, password } = req.body;
        // Validate input
        if (!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }
        if (username.length < 3) {
            return res.status(400).json({ message: 'Username must be at least 3 characters long' });
        }
        // Check if user already exists
        const existingUser = await User.findOne({$or: [{ username }, { email }]});
        if (existingUser) {
            return res.status(409).json({ message: 'Username or email already exists' });
        }

        // get a random avatar 
        const profileImage = `https://api.dicebear.com/6.x/avataaars/png?seed=${username}`;
        const newUser = new User({
            email,
            username,
            password,
            profileImage: profileImage
        });
        
        await newUser.save();

        const token = generateToken(newUser._id);
        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                profileImage: newUser.profileImage
            }
        });
    } catch (error) {
  console.error("Error registering user:", error);

  // Mongoose validation errors (minlength, required, etc.)
  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors)[0].message;
    return res.status(400).json({ message });
  }

  // Duplicate key error (email or username unique)
  if (error.code === 11000) {
    return res.status(409).json({
      message: 'Username or email already exists'
    });
  }

  // Fallback
  res.status(500).json({ message: 'Error registering user' });
}

});

router.post('/login', async(req, res) => {
    // Login logic here
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = generateToken(user._id);
        res.json({
            message: 'User logged in successfully',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileImage: user.profileImage
            }
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ message: 'Error logging in user' });
    }
});



export default router;