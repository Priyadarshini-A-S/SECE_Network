const prisma = require('../models/prismaClient');

// POST /api/teammate/request
const sendInterest = async (req, res) => {
  try {
    const { postId } = req.body;
    const requesterId = req.userId;

    const post = await prisma.post.findUnique({ where: { id: postId } });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.userId === requesterId)
      return res.status(400).json({ error: 'Cannot request your own post' });
    if (post.type !== 'LOOKING_FOR_TEAMMATE')
      return res.status(400).json({ error: 'Post is not looking for teammates' });

    const existing = await prisma.teammateRequest.findUnique({
      where: { postId_requesterId: { postId, requesterId } }
    });
    if (existing) return res.status(400).json({ error: 'Already sent interest' });

    const request = await prisma.teammateRequest.create({
      data: { postId, requesterId },
      include: { requester: { select: { id: true, name: true, username: true, avatar: true } } }
    });

    res.status(201).json(request);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/teammate/requests/:postId
const getRequestsForPost = async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.postId } });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.userId !== req.userId)
      return res.status(403).json({ error: 'Only post creator can view requests' });

    const requests = await prisma.teammateRequest.findMany({
      where: { postId: req.params.postId },
      include: {
        requester: { select: { id: true, name: true, username: true, avatar: true, domains: true, skills: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/teammate/request/:requestId/accept
const acceptRequest = async (req, res) => {
  try {
    const request = await prisma.teammateRequest.findUnique({
      where: { id: req.params.requestId },
      include: { post: true, requester: true }
    });

    if (!request) return res.status(404).json({ error: 'Request not found' });
    if (request.post.userId !== req.userId)
      return res.status(403).json({ error: 'Only post creator can accept requests' });
    if (request.status !== 'PENDING')
      return res.status(400).json({ error: 'Request already processed' });

    await prisma.teammateRequest.update({
      where: { id: request.id },
      data: { status: 'ACCEPTED' }
    });

    // Find existing group for this post
    let group = await prisma.group.findUnique({
      where: { postId: request.postId },
      include: { members: true }
    });

    if (!group) {
      const groupType =
        ['GenAI', 'Fullstack', 'Cloud', 'DevOps', 'Blockchain'].includes(request.post.domain)
          ? 'HACKATHON'
          : ['Data Science', 'VLSI', 'Cybersecurity'].includes(request.post.domain)
          ? 'PAPER_PRESENTATION'
          : 'PROJECT';

      const creator = await prisma.user.findUnique({ where: { id: req.userId } });

      group = await prisma.group.create({
        data: {
          name: `${creator.name}'s Team — ${request.post.domain}`,
          description: request.post.content.substring(0, 120),
          groupType,
          createdBy: req.userId,
          postId: request.postId,
          members: {
            create: [
              { userId: req.userId, role: 'ADMIN' },
              { userId: request.requesterId, role: 'MEMBER' }
            ]
          }
        },
        include: {
          members: {
            include: { user: { select: { id: true, name: true, username: true, avatar: true } } }
          }
        }
      });
    } else {
      const alreadyMember = group.members.some(m => m.userId === request.requesterId);
      if (!alreadyMember) {
        await prisma.groupMember.create({
          data: { groupId: group.id, userId: request.requesterId, role: 'MEMBER' }
        });
      }
      group = await prisma.group.findUnique({
        where: { id: group.id },
        include: {
          members: {
            include: { user: { select: { id: true, name: true, username: true, avatar: true } } }
          }
        }
      });
    }

    res.json({ message: 'Request accepted', group });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH /api/teammate/request/:requestId/reject
const rejectRequest = async (req, res) => {
  try {
    const request = await prisma.teammateRequest.findUnique({
      where: { id: req.params.requestId },
      include: { post: true }
    });

    if (!request) return res.status(404).json({ error: 'Request not found' });
    if (request.post.userId !== req.userId)
      return res.status(403).json({ error: 'Only post creator can reject requests' });
    if (request.status !== 'PENDING')
      return res.status(400).json({ error: 'Request already processed' });

    await prisma.teammateRequest.update({
      where: { id: request.id },
      data: { status: 'REJECTED' }
    });

    res.json({ message: 'Request rejected' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/teammate/my-requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await prisma.teammateRequest.findMany({
      where: { requesterId: req.userId },
      include: { post: { include: { user: { select: { id: true, name: true, avatar: true } } } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { sendInterest, getRequestsForPost, acceptRequest, rejectRequest, getMyRequests };
