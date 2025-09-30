const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/kl40garage_admin';

// Admin schema (simplified version for initialization)
const AdminSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, lowercase: true },
  password: String,
  role: { type: String, default: 'super_admin' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);

async function initializeAdmin() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB successfully!');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@kl40garage.com' });
    
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Email:', existingAdmin.email);
      console.log('You can login with the existing credentials.');
    } else {
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@123', salt);

      // Create admin user
      const admin = await Admin.create({
        name: 'Super Admin',
        email: 'admin@kl40garage.com',
        password: hashedPassword,
        role: 'super_admin',
        isActive: true,
      });

      console.log('✅ Admin user created successfully!');
      console.log('📧 Email: admin@kl40garage.com');
      console.log('🔑 Password: Admin@123');
      console.log('');
      console.log('⚠️  Please change the password after first login!');
    }

    await mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

initializeAdmin();
