# KL40 Garage Admin - Setup & Implementation Guide

## 📋 Complete Setup Instructions

### Step 1: Install Dependencies

Open PowerShell in the project directory and run:

```powershell
npm install
```

This will install all required dependencies including:

- Next.js 14
- React & React DOM
- NextAuth.js for authentication
- MongoDB & Mongoose
- Tailwind CSS
- React Hook Form
- React Toastify
- React Icons
- TypeScript

### Step 2: Setup MongoDB

#### Option A: Local MongoDB

1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:

```powershell
net start MongoDB
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Replace MONGODB_URI in `.env.local`

### Step 3: Configure Environment

The `.env.local` file is already created with default values. Update if needed:

```env
MONGODB_URI=mongodb://localhost:27017/kl40garage_admin
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
```

### Step 4: Initialize Database

Create the first admin user:

```powershell
node scripts/init-admin.js
```

You'll see:

```
✅ Admin user created successfully!
📧 Email: admin@kl40garage.com
🔑 Password: Admin@123
```

### Step 5: Start Development Server

```powershell
npm run dev
```

Visit http://localhost:3000 and login!

## 🎯 Using the Admin Panel

### 1. Login

- Go to http://localhost:3000
- Use credentials: admin@kl40garage.com / Admin@123
- Click "Sign In"

### 2. Add a Vehicle

- Click "Add New Vehicle" from dashboard
- Fill in all required fields:
  - Basic Info (title, brand, model, year, price)
  - Technical Specs (fuel type, transmission, etc.)
  - Description & Features
  - Images (use comma-separated URLs)
  - Status settings

### 3. Manage Vehicles

- View all vehicles in the "Vehicles" page
- Search and filter by status, brand
- Edit or delete vehicles
- Mark vehicles as "Featured"

### 4. Dashboard Overview

- See total vehicles count
- Monitor available/sold status
- Track views and inquiries
- View top brands
- See recent vehicles

## 🔗 Public Website Integration

### Database Connection

In your public website, connect to the same MongoDB database:

```javascript
// Example: Next.js public site
import mongoose from "mongoose";

const MONGODB_URI = "mongodb://localhost:27017/kl40garage_admin";

await mongoose.connect(MONGODB_URI);
```

### Fetch Vehicles

Create API routes in your public site:

```javascript
// pages/api/vehicles.js
import dbConnect from "@/lib/mongodb";
import Vehicle from "@/models/Vehicle";

export default async function handler(req, res) {
  await dbConnect();

  const vehicles = await Vehicle.find({ status: "available" })
    .sort({ createdAt: -1 })
    .limit(12);

  res.json({ vehicles });
}
```

### Create Malik Cars Page

```javascript
// pages/malik-cars/index.js
export default function MalikCarsPage({ vehicles }) {
  return (
    <div>
      <h1>Malik Cars - Premium Vehicles</h1>
      <div className="grid grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle._id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}

export async function getStaticProps() {
  const res = await fetch("YOUR_API/api/vehicles");
  const data = await res.json();

  return {
    props: { vehicles: data.vehicles },
    revalidate: 60, // Revalidate every 60 seconds
  };
}
```

### Vehicle Detail Page

```javascript
// pages/malik-cars/[slug].js
export default function VehicleDetailPage({ vehicle }) {
  return (
    <div>
      <h1>{vehicle.title}</h1>

      {/* Image Gallery */}
      <ImageGallery images={vehicle.images} />

      {/* Details */}
      <div>
        <p>Price: ${vehicle.price.toLocaleString()}</p>
        <p>Mileage: {vehicle.mileage} km</p>
        <p>Year: {vehicle.year}</p>
      </div>

      {/* Features */}
      <ul>
        {vehicle.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      {/* Inquiry Form */}
      <InquiryForm vehicleId={vehicle._id} />
    </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch("YOUR_API/api/vehicles");
  const data = await res.json();

  const paths = data.vehicles.map((v) => ({
    params: { slug: v.slug },
  }));

  return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const res = await fetch(`YOUR_API/api/vehicles/${params.slug}`);
  const data = await res.json();

  return {
    props: { vehicle: data.vehicle },
    revalidate: 60,
  };
}
```

## 📊 Database Schema Reference

See `database-schema.json` for complete details. Key fields:

### Vehicle Fields:

- **title**: "2020 BMW 5 Series M Sport"
- **slug**: "2020-bmw-5-series-m-sport" (auto-generated)
- **brand**: "BMW"
- **model**: "5 Series"
- **year**: 2020
- **price**: 50000
- **status**: "available" | "sold" | "reserved" | "under_inspection"
- **isFeatured**: true/false
- **images**: Array of { url, alt, isPrimary, order }
- **features**: Array of strings
- **description**: Detailed text

### Example Queries:

```javascript
// Get all available vehicles
const vehicles = await Vehicle.find({ status: "available" }).sort({
  createdAt: -1,
});

// Get featured vehicles
const featured = await Vehicle.find({
  status: "available",
  isFeatured: true,
}).limit(6);

// Get vehicle by slug
const vehicle = await Vehicle.findOne({ slug: "bmw-5-series-2020" });

// Search by brand
const bmwCars = await Vehicle.find({
  brand: "BMW",
  status: "available",
});

// Price range
const affordable = await Vehicle.find({
  price: { $gte: 30000, $lte: 50000 },
  status: "available",
});
```

## 🎨 UI Components for Public Site

Use the same color theme:

```css
/* colors.css */
:root {
  --color-black: #000000;
  --color-yellow: #ffd700;
  --color-red: #dc2626;
  --color-orange: #f97316;
  --color-white: #ffffff;
}
```

## 🔒 Security Best Practices

1. **Change Default Password**: Immediately after first login
2. **Use Strong Secrets**: Generate random NEXTAUTH_SECRET
3. **HTTPS in Production**: Always use HTTPS
4. **Environment Variables**: Never commit .env files
5. **Regular Backups**: Backup database regularly
6. **Input Validation**: Validate all user inputs
7. **Rate Limiting**: Add rate limiting to APIs

## 🚀 Production Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Environment Variables for Production:

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/kl40garage_admin
NEXTAUTH_URL=https://admin.kl40garage.com
NEXTAUTH_SECRET=generate-random-32-char-string
```

## 📞 Support & Troubleshooting

### Common Issues:

**MongoDB Connection Error:**

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

Solution: Start MongoDB service or check connection string

**NextAuth Error:**

```
Error: NEXTAUTH_SECRET missing
```

Solution: Add NEXTAUTH_SECRET to .env.local

**Port Already in Use:**

```
Error: Port 3000 is already in use
```

Solution: Kill the process or use different port:

```powershell
npm run dev -- -p 3001
```

## ✅ Checklist

- [ ] Dependencies installed
- [ ] MongoDB running
- [ ] Environment variables configured
- [ ] Admin user created
- [ ] Development server started
- [ ] Successfully logged in
- [ ] Added test vehicle
- [ ] Reviewed database schema
- [ ] Planned public site integration

## 🎉 You're All Set!

Your admin panel is ready to manage premium vehicles for Malik Cars. The system is:

✅ Fully functional
✅ Secure with authentication
✅ Professional UI with color theme
✅ Complete CRUD operations
✅ Ready for public site integration
✅ Well-documented database schema

Happy Managing! 🚗💨
