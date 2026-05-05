const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: 'priyadarshini.as2024cse@sece.ac.in' },
      update: {},
      create: {
        username: 'priya_as',
        name: 'Priyadarshini A S',
        email: 'priyadarshini.as2024cse@sece.ac.in',
        password: hashedPassword,
        bio: 'Passionate fullstack developer interested in cloud technologies',
        avatar: 'https://ui-avatars.com/api/?name=Priyadarshini+A+S&background=0D8ABC&color=fff',
        domains: ['Fullstack', 'Cloud'],
        skills: ['React', 'Node.js', 'AWS', 'Docker']
      }
    }),
    prisma.user.upsert({
      where: { email: 's.nethra2024cse@sece.ac.in' },
      update: {},
      create: {
        username: 'nethra_s',
        name: 'Nethra S',
        email: 's.nethra2024cse@sece.ac.in',
        password: hashedPassword,
        bio: 'AI enthusiast exploring the frontiers of machine learning',
        avatar: 'https://ui-avatars.com/api/?name=Nethra+S&background=7C3AED&color=fff',
        domains: ['GenAI', 'Data Science'],
        skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP']
      }
    }),
    prisma.user.upsert({
      where: { email: 'priya.p2024cse@sece.ac.in' },
      update: {},
      create: {
        username: 'priya_p',
        name: 'Priya P',
        email: 'priya.p2024cse@sece.ac.in',
        password: hashedPassword,
        bio: 'Security researcher and cloud architect',
        avatar: 'https://ui-avatars.com/api/?name=Priya+P&background=059669&color=fff',
        domains: ['Cybersecurity', 'Cloud'],
        skills: ['Penetration Testing', 'Network Security', 'Kubernetes']
      }
    }),
    prisma.user.upsert({
      where: { email: 'ramya.s2024cse@sece.ac.in' },
      update: {},
      create: {
        username: 'ramya_s',
        name: 'Ramya S',
        email: 'ramya.s2024cse@sece.ac.in',
        password: hashedPassword,
        bio: 'Hardware enthusiast building IoT solutions',
        avatar: 'https://ui-avatars.com/api/?name=Ramya+S&background=DC2626&color=fff',
        domains: ['ES&IoT', 'VLSI'],
        skills: ['Arduino', 'Raspberry Pi', 'Verilog', 'FPGA']
      }
    }),
    prisma.user.upsert({
      where: { email: 'monikha.k2024cse@sece.ac.in' },
      update: {},
      create: {
        username: 'monikha_k',
        name: 'Monikha K',
        email: 'monikha.k2024cse@sece.ac.in',
        password: hashedPassword,
        bio: 'Full-stack developer with a passion for data',
        avatar: 'https://ui-avatars.com/api/?name=Monikha+K&background=EA580C&color=fff',
        domains: ['Fullstack', 'Data Science'],
        skills: ['JavaScript', 'Python', 'MongoDB', 'Data Visualization']
      }
    })
  ]);

  console.log(`Created ${users.length} users`);

  // Create sample posts
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        userId: users[1].id,
        content: "Excited to announce our upcoming AI/ML Hackathon! Looking for teammates interested in NLP and computer vision. Let's build something amazing together! 🚀",
        domain: 'GenAI',
        type: 'LOOKING_FOR_TEAMMATE',
        lookingForTeammates: true
      }
    }),
    prisma.post.create({
      data: {
        userId: users[0].id,
        content: "Just deployed my first microservices architecture on AWS! The journey from monolith to microservices taught me so much about scalability and cloud design patterns.",
        domain: 'Cloud',
        type: 'NORMAL',
        lookingForTeammates: false
      }
    }),
    prisma.post.create({
      data: {
        userId: users[2].id,
        content: "Organizing a workshop on Ethical Hacking and Penetration Testing next week. Topics include OWASP Top 10, network scanning, and vulnerability assessment. Open to all! 🔐",
        domain: 'Cybersecurity',
        type: 'NORMAL',
        lookingForTeammates: false
      }
    }),
    prisma.post.create({
      data: {
        userId: users[3].id,
        content: "Working on a smart home automation project using ESP32 and MQTT. Need teammates with experience in embedded systems and mobile app development. Let's connect! 🏠",
        domain: 'ES&IoT',
        type: 'LOOKING_FOR_TEAMMATE',
        lookingForTeammates: true
      }
    }),
    prisma.post.create({
      data: {
        userId: users[4].id,
        content: "Presenting our research paper on 'Real-time Data Analytics using Apache Kafka and Spark' at the upcoming tech conference. Grateful for this opportunity! 📊",
        domain: 'Data Science',
        type: 'NORMAL',
        lookingForTeammates: false
      }
    })
  ]);

  console.log(`Created ${posts.length} posts`);

  // Create connections
  await prisma.connection.createMany({
    data: [
      { senderId: users[0].id, receiverId: users[1].id, status: 'ACCEPTED' },
      { senderId: users[0].id, receiverId: users[2].id, status: 'ACCEPTED' },
      { senderId: users[0].id, receiverId: users[4].id, status: 'ACCEPTED' },
      { senderId: users[1].id, receiverId: users[4].id, status: 'ACCEPTED' },
      { senderId: users[3].id, receiverId: users[4].id, status: 'ACCEPTED' }
    ],
    skipDuplicates: true
  });

  console.log('Created connections');

  // Create sample messages
  await prisma.message.createMany({
    data: [
      { senderId: users[1].id, receiverId: users[0].id, text: "Hey! Saw your cloud project. Impressive work!" },
      { senderId: users[0].id, receiverId: users[1].id, text: "Thanks! Your AI hackathon sounds exciting." },
      { senderId: users[1].id, receiverId: users[0].id, text: "Would love to collaborate on a project sometime!" }
    ]
  });

  console.log('Created messages');
  console.log('✅ Seed complete!');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
