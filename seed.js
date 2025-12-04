const db = require('./utils/db');
const User = require('./models/User');
const Tshirt = require('./models/Tshirt');

const seedTshirts = [
  {
    name: 'Classic White Tee',
    description: 'A timeless white cotton t-shirt perfect for any occasion',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
  },
  {
    name: 'Black V-Neck',
    description: 'Elegant black v-neck t-shirt made from premium cotton',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a',
  },
  {
    name: 'Navy Blue Crew',
    description: 'Classic navy blue crew neck, comfortable and durable',
    price: 22.99,
    imageUrl: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27',
  },
  {
    name: 'Vintage Gray',
    description: 'Soft vintage-washed gray tee with a relaxed fit',
    price: 27.99,
    imageUrl: 'https://images.unsplash.com/photo-1562157873-818bc0726f68',
  },
  {
    name: 'Striped Summer',
    description: 'Light blue and white striped t-shirt perfect for summer',
    price: 29.99,
    imageUrl: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990',
  },
  {
    name: 'Olive Green Basic',
    description: 'Earth-toned olive green t-shirt for a natural look',
    price: 21.99,
    imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820',
  },
  {
    name: 'Burgundy Premium',
    description: 'Deep burgundy t-shirt made from organic cotton',
    price: 32.99,
    imageUrl: 'https://images.unsplash.com/photo-1622445275463-afa2ab738c34',
  },
  {
    name: 'Heather Charcoal',
    description: 'Stylish heather charcoal blend with modern fit',
    price: 25.99,
    imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c',
  },
  {
    name: 'Sky Blue Pocket',
    description: 'Light sky blue t-shirt with chest pocket detail',
    price: 26.99,
    imageUrl: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4',
  },
  {
    name: 'Coral Pink',
    description: 'Vibrant coral pink t-shirt for a bold statement',
    price: 23.99,
    imageUrl: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77',
  },
  {
    name: 'Forest Green',
    description: 'Deep forest green t-shirt with sustainable materials',
    price: 28.99,
    imageUrl: 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d',
  },
  {
    name: 'Mustard Yellow',
    description: 'Trendy mustard yellow tee for a pop of color',
    price: 24.99,
    imageUrl: 'https://images.unsplash.com/photo-1618354691551-44de113f0164',
  },
];

async function seedDatabase() {
  console.log('Starting database seeding...\n');

  try {
    console.log('Creating admin user...');
    const user = await User.register(
      'admin@tshirt.com',
      'admin123',
      'Admin User',
      'admin'
    );
    console.log(`✓ Admin user created: ${user.email} (role: ${user.role})\n`);

    console.log('Creating t-shirts...');
    seedTshirts.forEach((tshirtData, index) => {
      const tshirt = Tshirt.create(
        tshirtData.name,
        tshirtData.description,
        tshirtData.price,
        tshirtData.imageUrl
      );
      console.log(`✓ Created: ${tshirt.name} - $${tshirt.price}`);
    });

    console.log(`\n✓ Successfully created ${seedTshirts.length} t-shirts!`);
    console.log('\nLogin credentials:');
    console.log('  Email: admin@tshirt.com');
    console.log('  Password: admin123');
    console.log('\nDatabase is ready to use!');
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
