import express from 'express';
import Post from '../models/Post.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get all posts
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch posts' });
    }
});

// Get single post
router.get('/:id', async (req, res) => {
    try {
        const post = await Post.findOne({ id: parseInt(req.params.id) });
        if (!post) {
            return res.status(404).json({ error: 'Post not found' });
        }
        res.json(post);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch post' });
    }
});

// Create post (Protected)
router.post('/', authenticate, async (req, res) => {
    try {
        const newPostData = req.body;

        // Generate new ID based on max existing ID
        const lastPost = await Post.findOne().sort({ id: -1 });
        const newId = lastPost ? lastPost.id + 1 : 1;

        const newPost = new Post({
            ...newPostData,
            id: newId,
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            readTime: Math.ceil(newPostData.content.split(/\s+/).length / 200) + ' min read'
        });

        await newPost.save();
        res.status(201).json(newPost);
    } catch (error) {
        console.error('Create post error:', error);
        res.status(500).json({ error: 'Failed to create post' });
    }
});

// Update post (Protected)
router.put('/:id', authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const updatedPost = await Post.findOneAndUpdate(
            { id: parseInt(id) },
            updateData,
            { new: true }
        );

        if (!updatedPost) {
            return res.status(404).json({ error: 'Post not found' });
        }

        res.json(updatedPost);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update post' });
    }
});

// Delete post (Protected)
router.delete('/:id', authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const deletedPost = await Post.findOneAndDelete({ id: parseInt(id) });

        if (!deletedPost) {
            return res.status(404).json({ error: 'Post not found' });
        }

        res.json({ message: 'Post deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete post' });
    }
});

export default router;
