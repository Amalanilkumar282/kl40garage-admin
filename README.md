# KL40 Garage - Malik Cars Admin Panel

A professional Next.js admin panel for managing premium pre-owned vehicle inventory for KL40 Garage's new business venture - Malik Cars.

## 🚗 Features

- **Authentication System**: Secure admin login with NextAuth.js
- **Vehicle Management**: Complete CRUD operations for premium vehicles
- **Rich Dashboard**: Real-time statistics and analytics
- **Professional UI**: Black, Yellow, Red, Orange, White color scheme
- **Responsive Design**: Works seamlessly on all devices
- **Database Schema**: Well-documented MongoDB schema for easy integration
- **Image Management**: Support for multiple vehicle images
- **Search & Filter**: Advanced filtering by status, brand, price, etc.
- **Featured Vehicles**: Mark vehicles as featured for homepage display
- **Inquiry Tracking**: Monitor customer inquiries and views

## 🎨 Color Theme

- **Primary Black**: #000000
- **Golden Yellow**: #FFD700
- **Vibrant Red**: #DC2626
- **Bold Orange**: #F97316
- **Pure White**: #FFFFFF

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB installed and running locally or MongoDB Atlas account
- Git (optional)

## 🚀 Quick Start

### 1. Install Dependencies

```powershell
npm install
```

### 2. Setup Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/kl40garage_admin

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production

# Admin Credentials (default)
ADMIN_EMAIL=admin@kl40garage.com
ADMIN_PASSWORD=Admin@123
```

**Important**: Change the `NEXTAUTH_SECRET` to a random string in production!

### 3. Initialize Database

Create the first admin user by running:

```powershell
node scripts/init-admin.js
```

This will create an admin user with:

- Email: admin@kl40garage.com
- Password: Admin@123

### 4. Start Development Server

```powershell
npm run dev
```

Visit http://localhost:3000 and login with the admin credentials.

## 📁 Project Structure

```
kl40garage-admin/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth configuration
│   │   ├── vehicles/               # Vehicle API routes
│   │   └── dashboard/stats/        # Dashboard statistics
│   ├── dashboard/
│   │   ├── vehicles/               # Vehicle management pages
│   │   ├── page.tsx                # Dashboard home
│   │   └── layout.tsx              # Protected layout
│   ├── login/                      # Login page
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── providers.tsx               # App providers
├── components/
│   ├── Sidebar.tsx                 # Navigation sidebar
│   └── Header.tsx                  # Top header bar
├── models/
│   ├── Vehicle.ts                  # Vehicle model
│   ├── Admin.ts                    # Admin user model
│   └── Inquiry.ts                  # Customer inquiry model
├── lib/
│   └── mongodb.ts                  # MongoDB connection
├── database-schema.json            # Complete DB schema documentation
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 📊 Database Schema

The complete database schema is documented in `database-schema.json`. It includes:

### Collections:

1. **vehicles** - Premium vehicle listings with all details
2. **admins** - Admin users with role-based access
3. **inquiries** - Customer inquiries about vehicles

### Key Features:

- Comprehensive vehicle information (brand, model, year, price, etc.)
- Multiple images support with primary image flag
- Status tracking (available, sold, reserved, under_inspection)
- Featured vehicle flag for homepage display
- View and inquiry counters
- Full service history and warranty tracking
- Accident history recording

## 🔗 Public Website Integration

To integrate with your public static website:

### 1. API Endpoints

Create these endpoints in your public site:

```javascript
// Fetch all available vehicles
GET /api/vehicles?status=available

// Fetch featured vehicles
GET /api/vehicles?isFeatured=true&status=available

// Fetch single vehicle by slug
GET /api/vehicles/[slug]

// Submit inquiry
POST /api/inquiries
```

### 2. Example Implementation

```javascript
// In your public website
async function fetchVehicles() {
  const response = await fetch("YOUR_ADMIN_API/api/vehicles?status=available");
  const data = await response.json();
  return data.data; // Array of vehicles
}

// Create vehicle detail page at /malik-cars/[slug]
// Display images in a carousel
// Show features as a list
// Add inquiry form
```

### 3. Suggested Pages

- **/malik-cars** - Vehicle listing page
- **/malik-cars/[slug]** - Individual vehicle detail page
- **/malik-cars/featured** - Featured vehicles showcase

## 🛠️ Available Scripts

```powershell
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🔐 Default Credentials

**First Login:**

- Email: admin@kl40garage.com
- Password: Admin@123

⚠️ **Important**: Change the password immediately after first login!

## 📱 Features Overview

### Dashboard

- Total vehicles count
- Available/Sold/Reserved status
- Total inventory value
- View and inquiry statistics
- Top brands chart
- Recent vehicles list

### Vehicle Management

- Add new vehicles with comprehensive details
- Edit existing vehicles
- Delete vehicles
- Search and filter
- Pagination support
- Image gallery management
- Status management

### Admin Features

- Secure authentication
- Role-based access (super_admin, admin, editor)
- Activity tracking
- Last login timestamp

## 🎯 Best Practices

1. **Images**: Use optimized images (WebP format recommended)
2. **Descriptions**: Write detailed, SEO-friendly descriptions
3. **Features**: List all relevant features for better conversion
4. **Status**: Keep vehicle status updated
5. **Pricing**: Update prices regularly
6. **Backup**: Regular database backups recommended

## 🐛 Troubleshooting

### MongoDB Connection Issues

```powershell
# Check if MongoDB is running
# Windows:
net start MongoDB

# Or use MongoDB Atlas connection string
```

### Port Already in Use

```powershell
# Change port in package.json
"dev": "next dev -p 3001"
```

### TypeScript Errors

```powershell
# Clear Next.js cache
Remove-Item -Recurse -Force .next
npm run dev
```

## 📚 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose
- **Forms**: React Hook Form
- **Notifications**: React Toastify
- **Icons**: React Icons

## 🚀 Production Deployment

### 1. Environment Variables

Set all environment variables in your hosting platform:

- MONGODB_URI (use MongoDB Atlas)
- NEXTAUTH_URL (your production URL)
- NEXTAUTH_SECRET (strong random string)

### 2. Build

```powershell
npm run build
```

### 3. Deploy

Compatible with:

- Vercel (recommended for Next.js)
- Netlify
- AWS
- DigitalOcean
- Any Node.js hosting

## 📄 License

Private project for KL40 Garage - All rights reserved

## 🤝 Support

For issues or questions, contact your development team.

---

**Built with ❤️ for KL40 Garage - Malik Cars Premium Vehicles**
