const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../models/prismaClient');

const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

const formatUser = (user) => {
  const { password, ...rest } = user;
  return rest;
};

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { username, name, email, password, bio, domains, skills } = req.body;

    const exists = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] }
    });
    if (exists) return res.status(400).json({ error: 'Email or username already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff`;

    const user = await prisma.user.create({
      data: { username, name, email, password: hashed, bio, avatar, domains: domains || [], skills: skills || [] }
    });

    res.status(201).json({ user: formatUser(user), token: generateToken(user.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findFirst({
      where: { OR: [{ email }, { username: email }] }
    });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    res.json({ user: formatUser(user), token: generateToken(user.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { register, login };
