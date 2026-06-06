const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');
const Event = require('../models/Event');

// Load environment variables from our .env file
dotenv.config({ path: '../.env' });

const students = [
  { name: 'Asha Rao', username: 'asha.rao', password: 'student123', role: 'student' },
  { name: 'Ravi Shetty', username: 'ravi.shetty', password: 'student123', role: 'student' },
  { name: 'Meera Nair', username: 'meera.nair', password: 'student123', role: 'student' },
  { name: 'Kiran Bhat', username: 'kiran.bhat', password: 'student123', role: 'student' },
  { name: 'Divya Kamath', username: 'divya.kamath', password: 'student123', role: 'student' },
  { name: 'Suresh Pai', username: 'suresh.pai', password: 'student123', role: 'student' },
  { name: 'Ananya Hegde', username: 'ananya.hegde', password: 'student123', role: 'student' },
  { name: 'Rohan Shenoy', username: 'rohan.shenoy', password: 'student123', role: 'student' },
  { name: 'Nisha Prabhu', username: 'nisha.prabhu', password: 'student123', role: 'student' },
  { name: 'Tejas Mallya', username: 'tejas.mallya', password: 'student123', role: 'student' },
  { name: 'Priya Bangera', username: 'priya.bangera', password: 'student123', role: 'student' }
];

const admin = {
  name: 'Shashank sir',
  username: 'admin',
  password: 'inspirante2026',
  role: 'admin'
};

const events = [
  { name: 'Tech Symposium 2026', date: '2026-07-10', venue: 'Main Auditorium', capacity: 120, attendees: [] },
  { name: 'Hackathon', date: '2026-07-15', venue: 'Lab Block C', capacity: 40, attendees: [] },
  { name: 'Cultural Fest', date: '2026-07-20', venue: 'Open Amphitheatre', capacity: 300, attendees: [] },
  { name: 'Workshop: React Basics', date: '2026-07-22', venue: 'Seminar Hall 2', capacity: 30, attendees: [] },
  { name: 'Placement Prep Talk', date: '2026-07-25', venue: 'Main Auditorium', capacity: 200, attendees: [] }
];

async function seedDatabase() {
  try {
    // Determine connection URI from .env or fallback onto local MongoDB instance
    const dbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/event_portal';
    
    console.log('Connecting to database...');
    await mongoose.connect(dbUri);
    console.log('Connected successfully.');

    // 1. Clear out any existing users and events to ensure a fresh clean state
    await User.deleteMany({});
    await Event.deleteMany({});
    console.log('Cleared existing database records.');

    // 2. Encrypt passwords and collect all user accounts to inject
    const allUsersToInsert = [...students, admin];
    
    for (const user of allUsersToInsert) {
      // Salt and hash the plain text passwords for security compliance
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }

    // 3. Batch insert users into MongoDB
    await User.insertMany(allUsersToInsert);
    console.log(`Successfully seeded ${allUsersToInsert.length} user accounts.`);

    // 4. Batch insert core events into MongoDB
    await Event.insertMany(events);
    console.log(`Successfully seeded ${events.length} system events.`);

    console.log('Database Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seed execution:', error);
    process.exit(1);
  }
}

seedDatabase();