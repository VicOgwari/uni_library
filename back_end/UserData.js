const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const { OAuth2Client } = require('google-auth-library');
const cookieParser = require('cookie-parser');
const authenticateUser = require('../src/Middleware/authenticateUser');
const { Document } = require('../src/Schema/DocumentSchema'); // Adjust the path as necessary



const app = express();
app.use(express.json());
app.use(cookieParser());

// Initialize Google OAuth2 Client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// Example secret for JWT
const JWT_SECRET = process.env.JWT_SECRET;
const EMAIL_VERIFICATION_SECRET = process.env.EMAIL_VERIFICATION_SECRET;

// Transporter for sending verification emails
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-email-password',
  },
});

app.post('/auth/signup', async (req, res) => {
    const { email, password, name } = req.body;
  
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }
  
      // Hash the password
      const passwordHash = await bcrypt.hash(password, 10);
  
      // Create a new user (but unverified at this stage)
      const newUser = new User({
        name,
        email,
        passwordHash,
        isVerified: false, // This field will indicate email verification
      });
  
      // Save the user to the database
      await newUser.save();
  
      // Create JWT token for email verification
      const emailToken = jwt.sign(
        { userId: newUser._id, email: newUser.email },
        EMAIL_VERIFICATION_SECRET,
        { expiresIn: '1h' } // Token valid for 1 hour
      );
  
      // Verification URL
      const verificationUrl = `http://green-books.com/verify-email/${emailToken}`;
  
      // Send verification email
      const mailOptions = {
        from: 'ovogwari@gmail.com',
        to: newUser.email,
        subject: 'Verify your email',
        text: `Click this link to verify your email: ${verificationUrl}`,
      };
  
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          return res.status(500).json({ message: 'Error sending email', error });
        }
        res.status(201).json({ message: 'Sign-up successful. Check your email to verify your account.' });
      });
    } catch (error) {
      res.status(500).json({ message: 'Error during sign-up', error });
    }
  });

app.get('/verify-email/:token', async (req, res) => {
    const { token } = req.params;
  
    try {
      // Verify the token using the same secret
      const decoded = jwt.verify(token, EMAIL_VERIFICATION_SECRET);
  
      // Find the user by decoded userId
      const user = await User.findById(decoded.userId);
  
      if (!user) {
        return res.status(400).json({ message: 'Invalid verification link' });
      }
  
      // Check if the email matches and if the user is already verified
      if (user.email === decoded.email && !user.isVerified) {
        user.isVerified = true; // Mark user as verified
        await user.save();
        return res.status(200).json({ message: 'Email successfully verified!' });
      }
  
      res.status(400).json({ message: 'Email already verified or invalid token' });
    } catch (error) {
      res.status(500).json({ message: 'Error verifying email', error });
    }
  });
  

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/user-auth', { useNewUrlParser: true, useUnifiedTopology: true });

// User Schema
const userSchema = new mongoose.Schema({
    // General user information
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    profileImage: { type: String }, // Profile picture, if available
    bio: { type: String, default: 'No bio available' },
    isVerified: { type: Boolean, default: false },
    location: { type: String, default: 'Not available' },
    documentsContributed: { type: Number, default: 0 },
    badges: { type: Number, default: 0 },
    recentActivity: [{ title: String, date: Date }],
  
    // Authentication-related fields
    googleId: { type: String, unique: true, sparse: true }, // Sparse allows it to be optional
    passwordHash: { type: String }, // For password-based sign-in
    oauthProvider: { type: String }, // If signed in with another OAuth provider (e.g., Facebook, GitHub)
    
    // Social information
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  }, { timestamps: true });
  
  
const User = mongoose.model('User', userSchema);
  

// Route to handle Google Sign-In
app.post('/auth/google', async (req, res) => {
  const { credential } = req.body;

  try {
    // Verify the token using the Google OAuth2 client
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID, 
    });
    const payload = ticket.getPayload();

    // Find or create a user in MongoDB
    let user = await User.findOne({ googleId: payload.sub });
    if (!user) {
      user = await User.create({
        googleId: payload.sub,
        name: payload.name,
        email: payload.email,
        picture: payload.picture,
      });
    }

    // Generate JWT token for the user
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '1h' });

    // Set JWT token in a cookie (or use localStorage on the client-side)
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production' });

    res.json({ success: true, message: 'User signed in', token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Authentication failed' });
  }
});

// Route to handle Email/Password Sign-In
app.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user || !user.passwordHash) {
        return res.status(400).json({ message: 'User not found or incorrect login method' });
      }
  
      const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordCorrect) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
  
      // Create and return JWT or session
      const token = jwt.sign({ userId: user._id }, JWT_SECRET);
      res.json({ token });
    } catch (error) {
      res.status(500).json({ message: 'Error logging in', error });
    }
});
  

// Route to verify session
app.get('/auth/verify', (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: 'No token found' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ success: true, userId: decoded.userId });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
});

// app.post('/api/users/:id/follow', async (req, res) => {
//     const currentUserId = req.user._id; 
//     // Assume you have middleware to decode JWT and attach the user to `req`
//     const targetUserId = req.params.id;
  
//     if (currentUserId === targetUserId) {
//       return res.status(400).json({ message: "Can't follow self." });
//     }
  
//     try {
//       const user = await User.findById(currentUserId);
//       const targetUser = await User.findById(targetUserId);
  
//       if (user.following.includes(targetUserId)) {
//         return res.status(400).json({ message: 'You are already following this user' });
//       }
  
//       user.following.push(targetUserId);
//       targetUser.followers.push(currentUserId);
  
//       await user.save();
//       await targetUser.save();
  
//       res.json({ message: 'User followed successfully' });
//     } catch (error) {
//       res.status(500).json({ message: 'Error following user', error });
//     }
// });

app.post('/api/users/:id/follow', authenticateUser, async (req, res) => {
  const userIdToFollow = req.params.id;
  const currentUser = req.user;

  // Add the follow request
  const userToFollow = await User.findById(userIdToFollow);

  if (!userToFollow.followers.includes(currentUser._id)) {
    userToFollow.followers.push(currentUser._id);
    await userToFollow.save();
  }

  if (!currentUser.following.includes(userToFollow._id)) {
    currentUser.following.push(userToFollow._id);
    await currentUser.save();
  }

  return res.status(200).send('Follow request sent.');
});

  
app.post('/api/documents/:id/support', authenticateUser, async (req, res) => {
  const { id } = req.params;
  const user = req.user; // The authenticated user

  // Get the document by id
  const document = await Document.findById(id);

  // Check if the user is the publisher
  if (document.publisher.equals(user._id)) {
    // Directly allow publishing
    document.supportingDocuments.push({ file: req.file, addedBy: user._id, addedAt: new Date() });
    await document.save();
    return res.status(200).send('Supporting document added.');
  }

  // Check if the user has permission to add (mutual follow check)
  const publisher = await User.findById(document.publisher);

  if (publisher.followers.includes(user._id) && user.followers.includes(publisher._id)) {
    document.supportingDocuments.push({ file: req.file, addedBy: user._id, addedAt: new Date() });
    await document.save();
    return res.status(200).send('Supporting document added.');
  }

  return res.status(403).send('Permission denied.');
});

app.post('/api/users/:id/unfollow', async (req, res) => {
    const currentUserId = req.user._id;
    const targetUserId = req.params.id;
  
    try {
      const user = await User.findById(currentUserId);
      const targetUser = await User.findById(targetUserId);
  
      if (!user.following.includes(targetUserId)) {
        return res.status(400).json({ message: 'You are not following this user' });
      }
  
      user.following = user.following.filter(id => id.toString() !== targetUserId);
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== currentUserId);
  
      await user.save();
      await targetUser.save();
  
      res.json({ message: 'User unfollowed successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error unfollowing user', error });
    }
});
  
app.post('/auth/resend-verification', async (req, res) => {
    const { email } = req.body;
  
    try {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: 'User not found' });
      }
  
      if (user.isVerified) {
        return res.status(400).json({ message: 'Email already verified' });
      }
  
      // Create JWT token for email verification
      const emailToken = jwt.sign(
        { userId: user._id, email: user.email },
        EMAIL_VERIFICATION_SECRET,
        { expiresIn: '1h' }
      );
  
      // Verification URL
      const verificationUrl = `http://your-domain.com/verify-email/${emailToken}`;
  
      // Resend verification email
      const mailOptions = {
        from: 'your-email@gmail.com',
        to: user.email,
        subject: 'Verify your email',
        text: `Click this link to verify your email: ${verificationUrl}`,
      };
  
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          return res.status(500).json({ message: 'Error sending email', error });
        }
        res.json({ message: 'Verification email resent. Check your inbox.' });
      });
    } catch (error) {
      res.status(500).json({ message: 'Error resending verification email', error });
    }
});

// Add new comment
app.post('/api/documents/:documentId/comments', authenticateUser, async (req, res) => {
  const { documentId } = req.params;
  const { text } = req.body;

  try {
    const document = await Document.findById(documentId);
    if (!document) return res.status(404).json({ message: 'Document not found' });

    const newComment = {
      text,
      author: req.user._id, // The user making the comment
      replies: []
    };

    document.comments.push(newComment);
    document.commentsCount += 1; // Increment comments count
    await document.save();

    res.status(201).json({ message: 'Comment added', document });
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment', error });
  }
});

// Add reply to a comment
app.post('/api/documents/:documentId/comments/:commentId/reply', authenticateUser, async (req, res) => {
  const { documentId, commentId } = req.params;
  const { text } = req.body;

  try {
    const document = await Document.findById(documentId);
    if (!document) return res.status(404).json({ message: 'Document not found' });

    const comment = document.comments.id(commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const newReply = {
      text,
      author: req.user._id
    };

    comment.replies.push(newReply);
    await document.save();

    res.status(201).json({ message: 'Reply added', document });
  } catch (error) {
    res.status(500).json({ message: 'Error adding reply', error });
  }
});

  

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
