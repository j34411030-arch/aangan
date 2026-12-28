require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { clerkMiddleware } = require('@clerk/express');
const { PrismaClient } = require('@prisma/client');
const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const streamifier = require('streamifier');

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware({
  publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
  secretKey: process.env.CLERK_SECRET_KEY,
}));

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

// --- Routes ---

// 1. Get all active homestays
app.get('/api/homestays', async (req, res) => {
  try {
    const homestays = await prisma.homestay.findMany({
      where: { isActive: true },
      include: { host: true }
    });
    res.json(homestays);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Create a Homestay Listing (Protected)
app.post('/api/homestays', async (req, res) => {
  try {
    const auth = req.auth;
    if (!auth.userId) return res.status(401).json({ error: 'Unauthorized' });

    const { title, description, location, pricePerNight, capacity, amenities } = req.body;
    
    // Find or Create User in DB based on Clerk ID
    let user = await prisma.user.findUnique({ where: { clerkId: auth.userId } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          clerkId: auth.userId,
          email: auth.sessionClaims?.email || 'unknown',
          role: 'HOST'
        }
      });
    }

    const homestay = await prisma.homestay.create({
      data: {
        title, description, location, pricePerNight: parseInt(pricePerNight), 
        capacity: parseInt(capacity), amenities: JSON.parse(amenities || '[]'),
        hostId: user.id
      }
    });
    res.json(homestay);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. Image Upload Endpoint
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = 'data:' + req.file.mimetype + ';base64,' + b64;
    
    const result = await cloudinary.uploader.upload(dataURI, {
      folder: 'aangan-listings',
    });
    
    res.json({ url: result.secure_url });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. Admin: Get all listings for approval
app.get('/api/admin/listings', async (req, res) => {
  // In a real app, check if req.auth.userId is an ADMIN in your DB
  const listings = await prisma.homestay.findMany();
  res.json(listings);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
