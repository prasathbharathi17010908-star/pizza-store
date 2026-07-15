require('dotenv').config();
const connectDB = require('./db');
const Pizza = require('./models/Pizza');
const mongoose = require('mongoose');

const menu = [
  { name: 'Margherita', description: 'Tomato, mozzarella, fresh basil', price: 199, category: 'veg', image_emoji: '🍕' },
  { name: 'Farmhouse', description: 'Onion, capsicum, tomato, sweetcorn, mushroom', price: 249, category: 'veg', image_emoji: '🌽' },
  { name: 'Paneer Tikka', description: 'Spiced paneer, onion, capsicum', price: 269, category: 'veg', image_emoji: '🧀' },
  { name: 'Pepperoni', description: 'Classic pepperoni, mozzarella', price: 289, category: 'non-veg', image_emoji: '🍕' },
  { name: 'Chicken Sausage', description: 'Chicken sausage, onion, bell pepper', price: 309, category: 'non-veg', image_emoji: '🌶️' },
  { name: 'BBQ Chicken', description: 'Grilled chicken, BBQ sauce, red onion', price: 329, category: 'non-veg', image_emoji: '🍗' }
];

async function seed() {
  await connectDB();
  await Pizza.deleteMany({});
  await Pizza.insertMany(menu);
  console.log(`Seeded ${menu.length} pizzas.`);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
