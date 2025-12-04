class InMemoryDB {
  constructor() {
    this.users = [];
    this.tshirts = [];
    this.userIdCounter = 1;
    this.tshirtIdCounter = 1;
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

  addTshirt(tshirt) {
    const newTshirt = {
      id: this.tshirtIdCounter++,
      ...tshirt,
      createdAt: new Date(),
    };
    this.tshirts.push(newTshirt);
    return newTshirt;
  }

  getAllTshirts() {
    return this.tshirts;
  }

  getTshirtById(id) {
    return this.tshirts.find((tshirt) => tshirt.id === id);
  }

  updateTshirt(id, updates) {
    const index = this.tshirts.findIndex((tshirt) => tshirt.id === id);
    if (index === -1) return null;

    this.tshirts[index] = {
      ...this.tshirts[index],
      ...updates,
      id,
      updatedAt: new Date(),
    };
    return this.tshirts[index];
  }

  deleteTshirt(id) {
    const index = this.tshirts.findIndex((tshirt) => tshirt.id === id);
    if (index === -1) return false;

    this.tshirts.splice(index, 1);
    return true;
  }
}

const db = new InMemoryDB();

module.exports = db;
