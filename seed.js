import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Sample blog posts data
const samplePosts = [
    {
        id: "1",
        title: "Essential Nutrition Guide for Your Furry Friends",
        excerpt: "Discover the best dietary practices to keep your pets healthy and happy. Learn about balanced nutrition, portion control, and essential vitamins.",
        content: "<h2>Understanding Pet Nutrition</h2><p>Proper nutrition is the foundation of your pet's health and wellbeing. Just like humans, pets require a balanced diet that includes proteins, carbohydrates, fats, vitamins, and minerals.</p><h3>Key Nutritional Components</h3><ul><li><strong>Proteins:</strong> Essential for muscle development and repair</li><li><strong>Fats:</strong> Provide energy and support cell function</li><li><strong>Carbohydrates:</strong> Supply energy and aid digestion</li><li><strong>Vitamins & Minerals:</strong> Support immune system and overall health</li></ul><p>Always consult with your veterinarian to determine the best diet for your specific pet's needs.</p>",
        category: "pet-care",
        author: "Dr. Sarah Mitchell",
        date: "2024-12-28",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
        tags: ["nutrition", "dogs", "cats", "health"],
        featured: true,
        createdAt: new Date("2024-12-28").toISOString(),
        updatedAt: new Date("2024-12-28").toISOString()
    },
    {
        id: "2",
        title: "How AI is Revolutionizing Smart Home Automation",
        excerpt: "Explore the latest AI advancements transforming how we interact with our homes. From voice assistants to predictive systems.",
        content: "<h2>The Future of Smart Homes</h2><p>Artificial Intelligence is transforming our homes into intelligent living spaces that adapt to our needs and preferences.</p><h3>AI-Powered Features</h3><ul><li>Voice-activated controls</li><li>Predictive temperature adjustment</li><li>Automated security systems</li><li>Energy consumption optimization</li></ul><p>These innovations are making our homes more comfortable, secure, and energy-efficient than ever before.</p>",
        category: "ai-automation",
        author: "Alex Chen",
        date: "2024-12-27",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
        tags: ["AI", "smart home", "automation", "IoT"],
        featured: true,
        createdAt: new Date("2024-12-27").toISOString(),
        updatedAt: new Date("2024-12-27").toISOString()
    },
    {
        id: "3",
        title: "Quick Fix: Solving Common WiFi Connectivity Issues",
        excerpt: "Troubleshoot your WiFi problems with these simple steps. Get back online faster with our comprehensive guide.",
        content: "<h2>WiFi Troubleshooting Guide</h2><p>WiFi connectivity issues can be frustrating, but most problems have simple solutions.</p><h3>Common Solutions</h3><ol><li>Restart your router and modem</li><li>Check for firmware updates</li><li>Move closer to the router</li><li>Change WiFi channel to avoid interference</li><li>Reset network settings on your device</li></ol><p>If problems persist, contact your internet service provider for assistance.</p>",
        category: "tech-fix",
        author: "Mike Roberts",
        date: "2024-12-26",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
        tags: ["WiFi", "networking", "troubleshooting", "connectivity"],
        featured: true,
        createdAt: new Date("2024-12-26").toISOString(),
        updatedAt: new Date("2024-12-26").toISOString()
    }
];

async function seedData() {
    try {
        // Hash admin password
        const hashedPassword = await bcrypt.hash('admin123', 10);

        // Create admin data
        const adminData = {
            username: 'admin',
            password: hashedPassword
        };

        // Write admin data
        const adminPath = path.join(__dirname, 'data/admin.json');
        await fs.writeFile(adminPath, JSON.stringify(adminData, null, 2));
        console.log('✅ Admin credentials created (username: admin, password: admin123)');

        // Write sample posts
        const postsPath = path.join(__dirname, 'data/posts.json');
        await fs.writeFile(postsPath, JSON.stringify(samplePosts, null, 2));
        console.log('✅ Sample blog posts created');

        console.log('🎉 Seed completed successfully!');
    } catch (error) {
        console.error('❌ Error seeding data:', error);
    }
}

seedData();
