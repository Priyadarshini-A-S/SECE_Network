const prisma = require('../models/prismaClient');

const groupInclude = {
  members: {
    include: { user: { select: { id: true, name: true, username: true, avatar: true } } }
  },
  creator: { select: { id: true, name: true, username: true, avatar: true } }
};

// GET /api/groups/my
const getMyGroups = async (req, res) => {
  try {
    const groups = await prisma.group.findMany({
      where: { members: { some: { userId: req.userId } } },
      include: groupInclude,
      orderBy: { createdAt: 'desc' }
    });
    res.json(groups);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/groups/:id
const getGroupById = async (req, res) => {
  try {
    const group = await prisma.group.findUnique({
      where: { id: req.params.id },
      include: groupInclude
    });
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const isMember = group.members.some(m => m.userId === req.userId);
    if (!isMember) return res.status(403).json({ error: 'Not a member of this group' });

    res.json(group);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/groups/:id/messages
const getGroupMessages = async (req, res) => {
  try {
    const group = await prisma.group.findUnique({
      where: { id: req.params.id },
      include: { members: true }
    });
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const isMember = group.members.some(m => m.userId === req.userId);
    if (!isMember) return res.status(403).json({ error: 'Not a member of this group' });

    const messages = await prisma.groupMessage.findMany({
      where: { groupId: req.params.id },
      include: { user: { select: { id: true, name: true, username: true, avatar: true } } },
      orderBy: { createdAt: 'asc' }
    });

    res.json(messages.map(m => ({
      id: m.id,
      groupId: m.groupId,
      senderId: m.userId,
      senderName: m.user.name,
      senderAvatar: m.user.avatar,
      text: m.text,
      timestamp: m.createdAt
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/groups/:id/messages
const sendGroupMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const group = await prisma.group.findUnique({
      where: { id: req.params.id },
      include: { members: true }
    });
    if (!group) return res.status(404).json({ error: 'Group not found' });

    const isMember = group.members.some(m => m.userId === req.userId);
    if (!isMember) return res.status(403).json({ error: 'Not a member of this group' });

    const message = await prisma.groupMessage.create({
      data: { groupId: req.params.id, userId: req.userId, text },
      include: { user: { select: { id: true, name: true, username: true, avatar: true } } }
    });

    res.status(201).json({
      id: message.id,
      groupId: message.groupId,
      senderId: message.userId,
      senderName: message.user.name,
      senderAvatar: message.user.avatar,
      text: message.text,
      timestamp: message.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getMyGroups, getGroupById, getGroupMessages, sendGroupMessage };
