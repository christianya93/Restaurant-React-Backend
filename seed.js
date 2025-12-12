const db = require('./utils/db');
const bcrypt = require('bcryptjs');

const seedProducts = [ 
  {
      category: "Lunch",
      title: "Bandeja Paisa",
      description: "Beans, rice, ground beef, pork crackling, sausage, egg, fried plantain slice.",
      image: "/assets/img/bandejaP.jpg",
      price: 18000
    },
    {
      category: "Lunch",
      title: "Hen Soup",
      description: "Traditional soup with cassava, potato, plantain, and free-range chicken.",
      image: "/assets/img/SancochodeGallina.jpg",
      price: 15000
    },
    {
      category: "Lunch",
      title: "Ajiaco",
      description: "Delicious soup with chicken, yellow potato, and corn on the cob.",
      image: "/assets/img/Ajiaco.jpg",
      price: 15000
    },
    {
      category: "Lunch",
      title: "Grilled Beef with Onions",
      description: "Juicy beef steak grilled with onions, served with rice, salad, and fries.",
      image: "/assets/img/Lomo-Encebollado.jpeg",
      price: 17000
    },
    {
      category: "Lunch",
      title: "Fried Fish",
      description: "Whole fried fish with coconut rice, salad, and patacones.",
      image: "/assets/img/pescadoFrito.jpg",
      price: 19000
    },
    {
      category: "Lunch",
      title: "Grilled Chicken",
      description: "Grilled chicken breast served with mashed potatoes and vegetables.",
      image: "/assets/img/polloALaPlancha.jpg",
      price: 16000
    },
    {
      category: "Cold Drinks",
      title: "Natural Juice",
      description: "Fresh fruit juice (orange, blackberry, mango, or lulo).",
      image: "/assets/img/jugosNaturales.jpg",
      price: 4000
    },
    {
      category: "Cold Drinks",
      title: "Guandolo",
      description: "Sugarcane water with lemon and ice.",
      image: "/assets/img/guandolo.jpg",
      price: 4500
    },
    {
      category: "Appetizers",
      title: "Empanadas",
      description: "Crispy turnovers filled with beef or chicken.",
      image: "/assets/img/empanadas.jpg",
      price: 2500
    },
    {
      category: "Appetizers",
      title: "French Fries",
      description: "Golden and salted fried potatoes.",
      image: "/assets/img/papasFritas.jpg",
      price: 3000
    }
 ];

async function seedDatabase() {
  console.log("🌱 Seeding in-memory database...\n");

  try {
    // limpiar base
    db.users = [];
    db.products = [];
    db.userIdCounter = 1;
    db.productIdCounter = 1;

    console.log("✓ Database cleaned");

    // Crear usuario admin
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const adminUser = db.addUser({
      email: "admin@product.com",
      password: hashedPassword,
      name: "Admin User",
      role: "admin",
    });

    console.log(`✓ Admin created: ${adminUser.email}`);

    // Insertar productos
    seedProducts.forEach((p) => db.addProduct(p));

    console.log(`✓ ${seedProducts.length} products inserted\n`);

    console.log(`🔐 Credentials:
    Email: admin@product.com
    Password: admin123\n`);

  } catch (err) {
    console.error("❌ Error seeding:", err);
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
