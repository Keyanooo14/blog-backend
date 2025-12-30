import mongoose from 'mongoose';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import Post from './models/Post.js';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars from root directory using absolute path
dotenv.config({ path: path.join(__dirname, '../.env') });

// Default URI if not in env
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pet_pixel_pulse';

async function migrateData() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Read existing JSON data
        const postsPath = path.join(__dirname, 'data/posts.json');
        const data = await fs.readFile(postsPath, 'utf8');
        const posts = JSON.parse(data);

        if (posts.length === 0) {
            console.log('No posts in JSON file to migrate.');
            return;
        }

        console.log(`Found ${posts.length} posts in JSON file.`);

        // Check if data already exists in DB
        const count = await Post.countDocuments();
        if (count > 0) {
            console.log(`Database already has ${count} posts. Skipping migration to prevent duplicates.`);
        } else {
            // Transform data to match Schema
            const transformedPosts = posts.map(post => ({
                ...post,
                id: parseInt(post.id),
                imageUrl: post.image || post.imageUrl || 'https://via.placeholder.com/800x400' // Fallback
            }));

            await Post.insertMany(transformedPosts);
            console.log('✅ Successfully migrated posts to MongoDB!');
        }

    } catch (error) {
        console.error('❌ Migration failed:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
        process.exit();
    }
}

migrateData();
