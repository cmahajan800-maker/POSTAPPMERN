require('dotenv').config();
const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const connectDB = require('./db/dbConnection');
const getImageKit = require('./services/storage');
const ImgPost = require('./model/imgPostModel.model');
const multer = require('multer');
dotenv.config();
const app = express();
connectDB();
app.use(cors());
app.use(express.json());

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'));
        }
    }
});

app.get('/', async (req, res) => {
    const posts = await ImgPost.find();
    res.status(200).json(posts);
});


app.post('/create-post', upload.single('image'), async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: 'Please select an image'
            });
        }

        const imagekit = await getImageKit();

        const { toFile } = await import('@imagekit/nodejs');

        // Upload image to ImageKit
        const uploadResponse = await imagekit.files.upload({
            file: await toFile(
                req.file.buffer,
                req.file.originalname
            ),
            fileName: req.file.originalname,
            folder: '/posts'
        });

        // Save post in MongoDB
        const post = await ImgPost.create({
            title,
            description,
            imageUrl: uploadResponse.url
        });

        res.status(201).json({
            message: 'Post created successfully',
            post
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: error.message
        });
    }
});
app.delete('/delete-post/:id', async (req, res) => {
    const { id } = req.params;
    await ImgPost.findByIdAndDelete(id);
    res.status(200).json({ message: 'Image post deleted successfully' });
});

app.patch('/update-post/:id', upload.single('image'), async (req, res) => {
    try {
        console.log('Update route reached');
        console.log('Body:', req.body);
        console.log('File:', req.file?.originalname);

        const { title, description } = req.body;

        const updateData = { title, description };

        if (req.file) {
            const imagekit = await getImageKit();
            const { toFile } = await import('@imagekit/nodejs');

            const uploadResponse = await imagekit.files.upload({
                file: await toFile(
                    req.file.buffer,
                    req.file.originalname
                ),
                fileName: req.file.originalname,
                folder: '/posts'
            });

            updateData.imageUrl = uploadResponse.url;
            updateData.imageFileId = uploadResponse.fileId;
        }

        const post = await ImgPost.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!post) {
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        res.status(200).json({
            message: 'Post updated successfully',
            post
        });

    } catch (error) {
        console.error('Update error:', error);

        res.status(500).json({
            message: error.message
        });
    }
});


// Get single post by ID
app.get('/imgPosts/:id', async (req, res) => {
    try {
        const post = await ImgPost.findById(req.params.id);

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(post);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// Update post by ID
app.patch('/update-post/:id', upload.single('image'), async (req, res) => {
    try {
        const post = await ImgPost.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(post);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
