const db = require('../utils/db');

class Tshirt {
  static create(name, description, price, imageUrl) {
    if (!name || !description || price === undefined || !imageUrl) {
      throw new Error('All fields are required: name, description, price, imageUrl');
    }

    if (typeof price !== 'number' || price < 0) {
      throw new Error('Price must be a positive number');
    }

    const tshirt = db.addTshirt({
      name,
      description,
      price,
      imageUrl
    });

    return tshirt;
  }

  static getAll() {
    return db.getAllTshirts();
  }

  static getById(id) {
    const tshirt = db.getTshirtById(parseInt(id));
    if (!tshirt) {
      throw new Error('T-shirt not found');
    }
    return tshirt;
  }

  static update(id, updates) {
    if (updates.price !== undefined && (typeof updates.price !== 'number' || updates.price < 0)) {
      throw new Error('Price must be a positive number');
    }

    const tshirt = db.updateTshirt(parseInt(id), updates);
    if (!tshirt) {
      throw new Error('T-shirt not found');
    }
    return tshirt;
  }

  static delete(id) {
    const success = db.deleteTshirt(parseInt(id));
    if (!success) {
      throw new Error('T-shirt not found');
    }
    return true;
  }
}

module.exports = Tshirt;
