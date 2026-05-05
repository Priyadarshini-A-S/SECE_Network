const prisma = require('../models/prismaClient');

const formatUser = (user) => { const { password, ...rest } = user; return rest; };

// GET /api/users
const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(users.map(formatUser));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/users/:id
const getUserById = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(formatUser(user));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/users/:id
const updateUser = async (req, res) => {
  try {
    if (req.params.id !== req.userId)
      return res.status(403).json({ error: 'Forbidden' });

    const { name, bio, domains, skills } = req.body;
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { name, bio, domains, skills }
    });
    res.json(formatUser(user));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllUsers, getUserById, updateUser };
