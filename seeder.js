const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/productModel');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/divishop')
  .then(() => console.log('MongoDB Connected for Seeding'))
  .catch(err => {
    console.log(err);
    process.exit(1);
  });

const generateProducts = (category, prefix, count) => {
  return Array.from({ length: count }, (_, i) => ({
    name: `${prefix} Product ${i + 1}`,
    price: parseFloat((Math.random() * 100 + 20).toFixed(2)),
    rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
    reviews: Math.floor(Math.random() * 500),
    image: `https://placehold.co/300x300?text=${prefix}+${i+1}`,
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    isNew: Math.random() > 0.7,
    discount: Math.random() > 0.8 ? Math.floor(Math.random() * 30) : 0,
    category: category,
    isFeatured: false
  }));
};

const featuredProducts = [
  {
    name: 'DESIGNER WATCH',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    category: 'ACCESSORIES',
    isFeatured: true
  },
  {
    name: 'DESIGNER SHOES',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    category: 'FASHION',
    isFeatured: true
  },
  {
    name: 'LIP MOISTURIZER',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=500&q=80',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    category: 'BEAUTY CARE',
    isFeatured: true
  },
  {
    name: 'AIR BUDS',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    category: 'GADGETS',
    isFeatured: true
  }
];

const seedData = async () => {
  try {
    await Product.deleteMany();
    console.log('Products Cleared');

    const gadgets = generateProducts('GADGETS', 'Gadget', 20);
    const beauty = generateProducts('BEAUTY CARE', 'Beauty', 18);
    const accessories = generateProducts('ACCESSORIES', 'Accessory', 25);
    const fashion = generateProducts('FASHION', 'Fashion', 22);
    const food = generateProducts('FOOD', 'Food', 15);

    const allProducts = [
      ...featuredProducts,
      ...gadgets,
      ...beauty,
      ...accessories,
      ...fashion,
      ...food
    ];

    await Product.insertMany(allProducts);
    console.log('Data Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error('Error Seeding Data:', error);
    process.exit(1);
  }
};

seedData();
