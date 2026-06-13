const bcrypt = require('bcryptjs');
const pool = require('./config/database');

async function createAdmin() {
    try {
        const name = 'Admin User';
        const email = 'admin@shop.com';
        const password = 'admin123';
        const role = 'admin';

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [existing] = await pool.execute(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            // Update existing user to admin
            await pool.execute(
                'UPDATE users SET role = ? WHERE email = ?',
                [role, email]
            );
            console.log('✅ Existing user updated to admin!');
        } else {
            await pool.execute(
                'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
                [name, email, hashedPassword, role]
            );
            console.log('✅ Admin user created successfully!');
        }

        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Role:', role);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━');
        
        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

createAdmin();
