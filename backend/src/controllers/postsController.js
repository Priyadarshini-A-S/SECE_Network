const prisma = require('../models/prismaClient');

const formatPost = (post) => ({
  id: post.id,
  userId: post.userId,
  content: post.content,
  domain: post.domain,
  type: post.type,
  lookingForTeammates: post.lookingForTeammates,
  timestamp: post.createdAt,
  likes: post.likes?.length || 0,
  likedBy: post.likes?.map(l => l.userId) || [],
  comments: post.comments?.map(c => ({
    id: c.id,
    userId: c.userId,
    content: c.content,
    timestamp: c.createdAt
  })) || [],
  author: post.user ? {
    id: post.user.id,
    name: post.user.name,
    username: post.user.username,
    avatar: post.user.avatar
  } : null
});

const postInclude = {
  user: { select: { id: true, name: true, username: true, avatar: true } },
  likes: true,
  comments: {
    include: { user: { select: { id: true, name: true, username: true, avatar: true } } },
    orderBy: { createdAt: 'asc' }
  }
};

// GET /api/posts
const getAllPosts = async (req, res) => {
  try {
    const { type } = req.query;
    const posts = await prisma.post.findMany({
      where: type ? { type } : undefined,
      include: postInclude,
      orderBy: { createdAt: 'desc' }
    });
    res.json(posts.map(formatPost));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/posts
const createPost = async (req, res) => {
  try {
    const { content, domain, lookingForTeammates } = req.body;
    const type = lookingForTeammates ? 'LOOKING_FOR_TEAMMATE' : 'NORMAL';

    const post = await prisma.post.create({
      data: { userId: req.userId, content, domain, type, lookingForTeammates: !!lookingForTeammates },
      include: postInclude
    });
    res.status(201).json(formatPost(post));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/posts/:id/like
const likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;

    const existing = await prisma.like.findUnique({ where: { postId_userId: { postId, userId } } });

    if (existing) {
      await prisma.like.delete({ where: { postId_userId: { postId, userId } } });
    } else {
      await prisma.like.create({ data: { postId, userId } });
    }

    const post = await prisma.post.findUnique({ where: { id: postId }, include: postInclude });
    res.json(formatPost(post));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/posts/:id/comment
const commentPost = async (req, res) => {
  try {
    const { content } = req.body;
    await prisma.comment.create({
      data: { postId: req.params.id, userId: req.userId, content }
    });
    const post = await prisma.post.findUnique({ where: { id: req.params.id }, include: postInclude });
    res.status(201).json(formatPost(post));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllPosts, createPost, likePost, commentPost };
