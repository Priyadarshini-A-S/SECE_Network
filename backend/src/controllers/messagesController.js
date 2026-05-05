const prisma = require('../models/prismaClient');

// GET /api/messages/:userId/:otherUserId
const getConversation = async (req, res) => {
  try {
    const { userId, otherUserId } = req.params;

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId }
        ]
      },
      orderBy: { createdAt: 'asc' }
    });

    res.json(messages.map(m => ({
      id: m.id,
      senderId: m.senderId,
      text: m.text,
      timestamp: m.createdAt
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/messages
const sendMessage = async (req, res) => {
  try {
    const { toUserId, text } = req.body;

    const message = await prisma.message.create({
      data: { senderId: req.userId, receiverId: toUserId, text }
    });

    res.status(201).json({ id: message.id, senderId: message.senderId, text: message.text, timestamp: message.createdAt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getConversation, sendMessage };
