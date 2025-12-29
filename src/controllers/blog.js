const { getDb } = require('../config/db');
const { ObjectId } = require('mongodb');

exports.createBlog = async (req, res) => {
  try {
    const db = getDb();

    if (!req.body.title) {
      return res.status(400).json({ message: 'Title is required' });
    }
    if (!req.body.body) {
      return res.status(400).json({ message: 'Body is required' });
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
    const db = getDb();

    const blog = await db.collection('blogs').findOne({
      _id: new ObjectId(req.params.id)
    });

    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    res.status(200).json(blog);
};

exports.updateBlog = async (req, res) => {
    const db = getDb();
    const dbresult = await db.collection('blogs').updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
    )

    if (dbresult.matchedCount === 0) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    res.status(200).json({ message: 'Blog updated successfully' });
}

exports.deleteBlog = async (req, res) => {
    const db = getDb();
    const dbresult = await db.collection('blogs').deleteOne({ _id: new ObjectId(req.params.id) });    
    if  (dbresult.deletedCount === 0) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    res.status(200).json({ message: 'Blog deleted successfully' });
}