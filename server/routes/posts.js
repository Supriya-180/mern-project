const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const multer = require('multer');
const fs = require('fs');
const uploadDir = 'uploads';
const authMiddleware = require('../middleware/authjwt');
const mongoose = require('mongoose');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// configure multer to save files to "uploads" folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  console.log("paramssssssssssss .....>>>>>", req)
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const sortOption = req.query.sorting;
  const searchKey = req.query.search;
  let search = ''
  if (searchKey && searchKey.length > 3) {
    search = searchKey;
  }
  let sort = {};
  switch (sortOption) {
    case "title-asc":
      sort = { title: 1 };
      break;

    case "title-desc":
      sort = { title: -1 };
      break;

    case "date-asc":
      sort = { date: 1 };
      break;

    case "date-desc":
      sort = { date: -1 };
      break;

    default:
      sort = {};
  }

  try {
    const startIndex = (page - 1) * limit;

    const searchFilter = search
      ? {
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { content: { $regex: search, $options: 'i' } },
          ],
        }
      : {};

    let posts = await Post.find(searchFilter)
      .sort(sort)
      .skip(startIndex)
      .limit(limit)
      .populate('user', 'email name');

    if (search) {
      posts = posts.filter(
        (post) =>
          post.user?.email?.toLowerCase().includes(search) ||
          post.title.toLowerCase().includes(search) ||
          post.content.toLowerCase().includes(search)
      );
    }

    const total = await Post.countDocuments(searchFilter);

    // posts = await Post.find().sort(sort).skip(startIndex).limit(limit).populate('user', 'email name');

    res.json({
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new post
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  console.log("route,,=>", req)
  const post = new Post({
    user: req.user.id,
    title: req.body.title,
    content: req.body.content,
    image:   req.file ? req.file.filename : null
  });

  try {
    const savedPost = await post.save();
    res.json(savedPost);
  } catch (err) {
    res.json({ message: err });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// show a single post
router.get('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid post ID' });
  }

  try {
    const post = await Post.findById(id).populate('user', 'email name');;
    if (!post) return res.status(404).json({ message: 'Post not found' });

    res.json({ data: post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
})


module.exports = router;
