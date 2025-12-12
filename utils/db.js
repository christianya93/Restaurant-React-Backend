class InMemoryDB {
  constructor() {
    this.users = [];
    this.products = [];
    this.userIdCounter = 1;
    this.productIdCounter = 1;
  }

  addUser(user) {
    const newUser = {
      id: this.userIdCounter++,
      ...user,
      role: user.role || 'user',
      createdAt: new Date(),
    };
    this.users.push(newUser);
    return newUser;
  }

  findUserByEmail(email) {
    return this.users.find((user) => user.email === email);
  }

  findUserById(id) {
    return this.users.find((user) => user.id === id);
  }

  addProduct(product) {
    const newProduct = {
      id: this.productIdCounter++,
      ...product,
      createdAt: new Date(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  getAllProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find((product) => product.id === id);
  }

  updateProduct(id, updates) {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) return null;

    this.products[index] = {
      ...this.products[index],
      ...updates,
      id,
      updatedAt: new Date(),
    };
    return this.products[index];
  }

  deleteProduct(id) {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }
}

const db = new InMemoryDB();

module.exports = db;
