const express = require('express');
const multer = require('multer');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Enable CORS
app.use(cors());

// Set up Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

// Serve static files (for uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Upload endpoint
app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const imagePath = req.file.path;

    // Call facial recognition API (replace with your API)
    const apiUrl = 'https://api.faceplusplus.com/facepp/v3/detect';
    const apiKey = 'YOUR_API_KEY'; // Replace with your API key
    const apiSecret = 'YOUR_API_SECRET'; // Replace with your API secret

    const formData = new FormData();
    formData.append('api_key', apiKey);
    formData.append('api_secret', apiSecret);
    formData.append('image_file', fs.createReadStream(imagePath));

    const response = await axios.post(apiUrl, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    // Extract social media links (mock data for now)
    const socialMediaLinks = {
      facebook: 'https://facebook.com/johndoe',
      instagram: 'https://instagram.com/johndoe',
      twitter: 'https://twitter.com/johndoe',
    };

    res.status(200).json({
      message: 'Image uploaded and processed successfully',
      imageUrl: `http://localhost:${PORT}/uploads/${req.file.filename}`,
      socialMediaLinks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error processing image' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});