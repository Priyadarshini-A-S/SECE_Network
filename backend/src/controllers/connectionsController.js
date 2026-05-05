const prisma = require('../models/prismaClient');

// POST /api/connections/request
const sendRequest = async (req, res) => {
  try {
    const { toUserId } = req.body;
    const fromUserId = req.userId;

    if (fromUserId === toUserId)
      return res.status(400).json({ error: 'Cannot connect with yourself' });

    const existing = await prisma.connection.findFirst({
      where: {
        OR: [
          { senderId: fromUserId, receiverId: toUserId },
          { senderId: toUserId, receiverId: fromUserId }
        ]
      }
    });

    if (existing) {
      if (existing.status === 'ACCEPTED') return res.status(400).json({ error: 'Already connected' });
      // Accept if reverse request exists
      if (existing.senderId === toUserId) {
        const updated = await prisma.connection.update({
          where: { id: existing.id },
          data: { status: 'ACCEPTED' }
        });
        return res.json({ success: true, status: 'ACCEPTED', connection: updated });
      }
      return res.status(400).json({ error: 'Request already sent' });
    }

    const connection = await prisma.connection.create({
      data: { senderId: fromUserId, receiverId: toUserId, status: 'ACCEPTED' }
    });
    res.status(201).json({ success: true, status: 'ACCEPTED', connection });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/connections/:userId
const getConnections = async (req, res) => {
  try {
    const userId = req.params.userId;

    const connections = await prisma.connection.findMany({
      where: {
        status: 'ACCEPTED',
        OR: [{ senderId: userId }, { receiverId: userId }]
      },
      include: {
        sender: { select: { id: true, name: true, username: true, avatar: true, domains: true, bio: true } },
        receiver: { select: { id: true, name: true, username: true, avatar: true, domains: true, bio: true } }
      }
    });

    const connectedUsers = connections.map(c =>
      c.senderId === userId ? c.receiver : c.sender
    );

    res.json(connectedUsers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { sendRequest, getConnections };
