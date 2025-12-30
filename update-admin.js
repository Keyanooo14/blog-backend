import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function updateAdmin() {
    try {
        // Hash the new password "admin"
        const hashedPassword = await bcrypt.hash('admin', 10);

        // Create admin data
        const adminData = {
            username: 'admin',
            password: hashedPassword
        };

        // Write admin data
        const adminPath = path.join(__dirname, 'data/admin.json');
        await fs.writeFile(adminPath, JSON.stringify(adminData, null, 2));
        console.log('✅ Admin credentials updated!');
        console.log('   Username: admin');
        console.log('   Password: admin');

    } catch (error) {
        console.error('❌ Error updating admin:', error);
    }
}

updateAdmin();
