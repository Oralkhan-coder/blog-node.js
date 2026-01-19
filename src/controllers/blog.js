const { getDb } = require('../config/db');
const { ObjectId } = require('mongodb');

const ALLOWED_FIELDS = ['title', 'body', 'author'];

const validateBlogBody = (body) => {
    const keys = Object.keys(body);
    const invalidFields = keys.filter(key => !ALLOWED_FIELDS.includes(key));
    if (invalidFields.length > 0) {
        return { valid: false, message: `Unexpected fields: ${invalidFields.join(', ')}` };
    }
    return { valid: true };
};

exports.createBlog = async (req, res) => {
  try {
    const db = getDb();

    if (!req.body.title) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (!req.body.body) {
      return res.status(400).json({ message: 'Body is required' });
    }

    const validation = validateBlogBody(req.body);
    if (!validation.valid) {
        return res.status(400).json({ message: validation.message });
    }

    const blog = {
      title: req.body.title,
      body: req.body.body,
      author: req.body.author || "Anonymous",
      createdAt: new Date(),
      updatedAt: null
    };

    const result = await db.collection('blogs').insertOne(blog);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBlogs = async (req, res) => {
    try {
        const db = getDb();
        const blogs = await db.collection('blogs').find().toArray();
        res.status(200).json(blogs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.getBlogById = async (req, res) => {
    try {
        const db = getDb();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid Blog ID format' });
        }

        const blog = await db.collection('blogs').findOne({
            _id: new ObjectId(req.params.id)
        });

        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        res.status(200).json(blog);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateBlog = async (req, res) => {
    try {
        const db = getDb();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid Blog ID format' });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: 'Request body cannot be empty' });
        }

        const validation = validateBlogBody(req.body);
        if (!validation.valid) {
            return res.status(400).json({ message: validation.message });
        }

        const updateData = { ...req.body, updatedAt: new Date() };

        const dbresult = await db.collection('blogs').updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updateData }
        );

        if (dbresult.matchedCount === 0) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json({ message: 'Blog updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

exports.deleteBlog = async (req, res) => {
    try {
        const db = getDb();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid Blog ID format' });
        }

        const dbresult = await db.collection('blogs').deleteOne({ _id: new ObjectId(req.params.id) });    
        if  (dbresult.deletedCount === 0) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json({ message: 'Blog deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}